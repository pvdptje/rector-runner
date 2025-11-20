import * as vscode from 'vscode';

export function getRectorTerminal(cwd: string): vscode.Terminal {
    let terminal = vscode.window.terminals.find(t => t.name === 'Go-Rector');
    
    if (terminal) {
        return terminal;
    }

    return vscode.window.createTerminal({
        name: 'Go-Rector',
        cwd: cwd
    });
}