Set WshShell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")

appDir = fso.GetParentFolderName(WScript.ScriptFullName)
WshShell.CurrentDirectory = appDir

localNode = appDir & "\node.exe"
sysNode = "C:\Program Files\nodejs\node.exe"

If fso.FileExists(localNode) Then
    nodeExe = """" & localNode & """"
ElseIf fso.FileExists(sysNode) Then
    nodeExe = """" & sysNode & """"
Else
    nodeExe = "node"
End If

WshShell.Run nodeExe & " server.cjs", 0, False
