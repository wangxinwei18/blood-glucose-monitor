import * as XLSX from 'xlsx';
import { ParsedData } from '../types';

// 解析 Excel 文件
export const parseExcel = (file: File): Promise<ParsedData> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json<any>(sheet);
        
        const labels: string[] = [];
        const values: number[] = [];
        
        for (const row of rows) {
          // 尝试多种可能的列名
          const dt = row['日期时间'] || row['时间'] || row['DateTime'] || row['date'];
          const g = row['血糖值'] || row['血糖'] || row['Glucose'] || row['value'];
          
          if (dt && g) {
            const glucoseValue = parseFloat(g);
            if (!isNaN(glucoseValue)) {
              labels.push(String(dt));
              values.push(glucoseValue);
            }
          }
        }
        
        resolve({ labels, values });
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
};

// 解析 CSV 文件（支持多种格式）
export const parseCSV = (file: File): Promise<ParsedData> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const lines = text.split('\n');
        const labels: string[] = [];
        const values: number[] = [];
        
        // 跳过标题行，从第二行开始
        for (let i = 1; i < lines.length; i++) {
          const line = lines[i].trim();
          if (!line) continue; // 跳过空行
          
          const parts = line.split(',');
          if (parts.length >= 2) {
            let dt = '';
            let g = NaN;
            
            // 格式1: 日期,时间,血糖值,备注 (4列)
            if (parts.length >= 3) {
              dt = `${parts[0].trim()} ${parts[1].trim()}`;
              g = parseFloat(parts[2].trim());
            }
            // 格式2: 日期时间,血糖值 (2列)
            else {
              dt = parts[0].trim();
              g = parseFloat(parts[1].trim());
            }
            
            if (!isNaN(g) && dt) {
              labels.push(dt);
              values.push(g);
            }
          }
        }
        
        resolve({ labels, values });
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = reject;
    reader.readAsText(file);
  });
};

// 解析 TXT 文件（多种血糖仪格式）
export const parseTXT = (file: File): Promise<ParsedData> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const lines = text.split('\n');
        const labels: string[] = [];
        const values: number[] = [];
        
        // 格式1: 血糖仪导出格式（带高低标记）
        // 例如: 星期五 2026/06/05 時間 10:06 下午 血糖 13.6 (高) mmol/L
        const regex1 = /(\S+)\s+(\d{4}\/\d{2}\/\d{2})\s+時間\s+(\d{2}:\d{2})\s+(上午|下午)\s+血糖\s+([\d.]+)\s*\([^)]*\)?/;
        
        // 格式2: 血糖仪导出格式（不带标记）
        // 例如: 星期五 2026/06/05 時間 07:01 下午 血糖 6.7 mmol/L
        const regex2 = /(\S+)\s+(\d{4}\/\d{2}\/\d{2})\s+時間\s+(\d{2}:\d{2})\s+(上午|下午)\s+血糖\s+([\d.]+)/;
        
        // 格式3: 简单文本格式（日期 时间 血糖值）
        // 例如: 2026-05-01 07:30 5.8
        const regex3 = /(\d{4}[-/]\d{2}[-/]\d{2})\s+(\d{2}:\d{2})\s+([\d.]+)/;
        
        for (const line of lines) {
          const trimmedLine = line.trim();
          if (!trimmedLine) continue; // 跳过空行
          
          let match = trimmedLine.match(regex1); // 先尝试格式1（带标记）
          if (!match) {
            match = trimmedLine.match(regex2); // 再尝试格式2（不带标记）
          }
          if (!match) {
            match = trimmedLine.match(regex3); // 最后尝试格式3（简单格式）
          }
          
          if (match) {
            let date, time, glucose;
            
            // 判断是哪种格式
            if (match.length === 6) {
              // 格式1或格式2（血糖仪格式）
              [, , date, time, , glucose] = match;
              const ampm = match[4];
              let hour = parseInt(time.split(':')[0]);
              const minute = time.split(':')[1];
              
              // 转换12小时制为24小时制
              if (ampm === '下午' && hour !== 12) hour += 12;
              if (ampm === '上午' && hour === 12) hour = 0;
              
              time = `${hour.toString().padStart(2, '0')}:${minute}`;
            } else {
              // 格式3（简单格式）
              [, date, time, glucose] = match;
            }
            
            labels.push(`${date} ${time}`);
            values.push(parseFloat(glucose));
          }
        }
        
        resolve({ labels, values });
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = reject;
    reader.readAsText(file);
  });
};

// 根据文件扩展名选择解析方法（智能识别）
export const parseFile = async (file: File): Promise<ParsedData> => {
  const ext = file.name.split('.').pop()?.toLowerCase();
  
  // 先读取文件内容，智能判断格式
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = async (e) => {
      try {
        const content = e.target?.result as string;
        const firstLine = content.split('\n')[0].trim();
        
        // 智能判断：如果第一行包含逗号，可能是CSV格式
        // 排除血糖仪格式（包含“時間”关键字且有特定结构）
        const isCSVFormat = firstLine.includes(',') && !firstLine.match(/\S+\s+\d{4}\/\d{2}\/\d{2}\s+時間/);
        
        // 根据扩展名和内容智能选择解析器
        if (ext === 'xlsx' || ext === 'xls') {
          resolve(await parseExcel(file));
        } else if (ext === 'csv' || (ext === 'txt' && isCSVFormat)) {
          // CSV文件或TXT但内容是CSV格式
          resolve(await parseCSV(file));
        } else if (ext === 'txt') {
          // TXT文件且内容不是CSV格式
          resolve(await parseTXT(file));
        } else {
          // 未知扩展名，尝试智能判断
          if (isCSVFormat) {
            resolve(await parseCSV(file));
          } else {
            resolve(await parseTXT(file));
          }
        }
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = reject;
    reader.readAsText(file);
  });
};
