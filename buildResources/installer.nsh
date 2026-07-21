; Custom NSIS script for multi-language support and duplicate installation detection

!macro customInit
  ; Show language selection dialog
  !insertmacro MUI_LANGDLL_DISPLAY
  
  ; Check if already installed by reading uninstall registry key
  ; Using hardcoded AppId from package.json: com.bloodglucose.monitor
  ReadRegStr $0 HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\com.bloodglucose.monitor_is1" "InstallLocation"
  
  IfErrors not_installed
    
    ; App is already installed, show confirmation dialog
    MessageBox MB_YESNO|MB_ICONQUESTION "$(^Name) is already installed.\n\nDo you want to reinstall (overwrite existing installation)?\n\nClick Yes to reinstall, No to cancel." IDYES continue_install IDNO abort_install
    
    continue_install:
      Goto end_check
      
    abort_install:
      Abort
      
  not_installed:
    ; Not installed, proceed normally
    
  end_check:
!macroend
