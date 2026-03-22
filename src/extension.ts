import * as vscode from 'vscode'

function getHtml() {
	return `
    <!DOCTYPE html>
    <html>
		<head>
			<style>
				.rectangle{
					width:25rem;
					height:3rem;
					border:1px solid gray;
					border-radius:15px;
					color:white;
					background-color: navy;
					text-align:center;
					line-height:2.8rem;
					margin:4rem 0 0 12rem;
				}
			</style>
		</head>

    <body>
      <div id="app"></div>
			<div class='rectangle'>EXTEST MINIMAL EXTENSION PAGE</div>
      <script type="module" src="http://localhost:5173/src/main.ts"></script>
    </body>
    </html>
  `
}
export async function activate(context: vscode.ExtensionContext) {

	vscode.window.showInformationMessage('EXTEST MINIMAL -- activate')
	const workspaceFolders: readonly vscode.WorkspaceFolder[] | undefined = vscode.workspace.workspaceFolders

	// The commandId parameter must match the command field in package.json
	const disposable = vscode.commands.registerCommand('extest.minimal', () => {

		const outputChannel = vscode.window.createOutputChannel('WebView Logs')
		const panel = vscode.window.createWebviewPanel(
			'extest',
			'EXTEST MINIMAL EXTEBSIOn',
			vscode.ViewColumn.One,
			{
				enableScripts: true,
				retainContextWhenHidden: true
			}
		)
		// vscode.window.showInformationMessage(`panel created type: ${typeof panel}`)

		// panel.webview.html = getWebviewContent(panel, context) // -MIN
		panel.webview.html = getHtml()	// MIN

		panel.webview.onDidReceiveMessage(async (msg) => {
			// Should individaul case blocks refactor in functions? This is clumsy
			switch (msg.command) {
				case 'input':		// MIN
					vscode.window.showInformationMessage(`Input: ${msg.payload}`)
					panel.webview.postMessage({
						command: 'reply',
						payload: 'Hello from EXTEST MINIMAL'
					})
					break
				case 'log':
					// vscode.window.showInformationMessage(`Bane command log ${msg.text}`);
					vscode.window.showInformationMessage(`log ${msg.text}`)
					// log should have at least a text property
					// Or log to output channel
					outputChannel.appendLine(`[WebView log outputChannel ${msg.text}] `)
					outputChannel.show(true) // false = don't preserve focus
					break
				default:
					throw new Error('msg.command not specified')
			}

		})

		context.subscriptions.push(disposable)
	})
}
// This method is called when your extension is deactivated
export function deactivate() { }
