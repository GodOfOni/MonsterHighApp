Set WshShell = CreateObject("WScript.Shell")
projectDir = WshShell.ExpandEnvironmentStrings("%USERPROFILE%") & "\Documents\GitHub\MonsterHighApp\dollector-react"
WshShell.CurrentDirectory = projectDir
WshShell.Run """C:\Program Files\nodejs\node.exe"" server.cjs", 0, False
