; Version 0.13 and earlier kept references INSIDE the application directory.
; Preserve them before electron-builder invokes the previous uninstaller.
; No archive extraction and no dependency on files beside the new installer.
!include "FileFunc.nsh"
; Older clients may invoke Setup without the in-app free-space check.
; Use the caller's available bytes and exit before uninstalling anything.
!macro bwCheckSpace directory
  Push $0
  Push $1
  Push $2
  ${GetRoot} "${directory}" $0
  StrCpy $0 "$0\"
  System::Call 'kernel32::GetDiskFreeSpaceExW(w r0, *l .r1, p 0, p 0) i.r2'
  ${If} $2 == 0
    MessageBox MB_OK|MB_ICONSTOP "Setup could not verify free space on $0. Check the drive and try again. Your current app has not been removed." /SD IDOK
    SetErrorLevel 8
    Quit
  ${EndIf}
  System::Int64Op $1 < 1610612736
  Pop $2
  ${If} $2 != 0
    MessageBox MB_OK|MB_ICONSTOP "Setup needs at least 1.5 GiB free on $0. Free space and try again. Your current app has not been removed." /SD IDOK
    SetErrorLevel 112
    Quit
  ${EndIf}
  Pop $2
  Pop $1
  Pop $0
!macroend

; Assisted installs can change drives after .onInit. This invisible
; custom page checks the final path and skips to the installation page.
!macro customPageAfterChangeDir
  Page custom bwVerifyDestination
  Function bwVerifyDestination
    !insertmacro bwCheckSpace "$INSTDIR"
    Abort
  FunctionEnd
!macroend

!macro customInit
  !insertmacro bwCheckSpace "$TEMP"
  !insertmacro bwCheckSpace "$LOCALAPPDATA"
  !insertmacro bwCheckSpace "$INSTDIR"
  IfFileExists "$INSTDIR\resources\library\manifest.json" 0 bw_preserve_done
    DetailPrint "Preserving your existing offline references..."
    nsExec::ExecToLog '"$SYSDIR\robocopy.exe" "$INSTDIR\resources\library" "$LOCALAPPDATA\BlackWire\legacy-library" /E /R:1 /W:1 /XJ /NFL /NDL /NJH /NJS'
    Pop $R0
    ${If} $R0 == "error"
    ${OrIf} $R0 == "timeout"
    ${OrIf} $R0 >= 8
      MessageBox MB_OK|MB_ICONSTOP "Your existing offline library could not be preserved. Check free disk space and folder permissions, then try again. Your current installation has not been removed." /SD IDOK
      SetErrorLevel 8
      Quit
    ${EndIf}
  bw_preserve_done:
!macroend
