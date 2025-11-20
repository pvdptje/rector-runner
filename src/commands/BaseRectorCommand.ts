import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';

import { getRectorTerminal } from '../services/terminal';

export abstract class BaseRectorCommand {

    public async handle() {
        const editor = vscode.window.activeTextEditor;

        if (!editor) {
            vscode.window.showErrorMessage('Please open a file/project first.');
            return;
        }

        const workspaceFolder = vscode.workspace.getWorkspaceFolder(editor.document.uri);

        if (!workspaceFolder) {
            vscode.window.showErrorMessage('File is not part of a workspace/project.');
            return;
        }

        const projectRoot = workspaceFolder.uri.fsPath;
        const configPath = path.join(projectRoot, 'rector.php');

        if (!fs.existsSync(configPath)) {
            const choice = await vscode.window.showErrorMessage(
                'No rector.php found in project root!',
                'Create one?',
                'Cancel'
            );

            if (choice === 'Create one?') {
                this.createConfig(projectRoot);
            }

            return;
        }

        await editor.document.save();

        const filePath = editor.document.fileName;
        const terminal = getRectorTerminal(projectRoot);
        terminal.show();

        const commandString = this.buildRectorCommand(filePath);

        terminal.sendText(commandString);
    }

    private async createConfig(rootPath: string) {
        const terminal = getRectorTerminal(rootPath);
        terminal.show();
        terminal.sendText('vendor/bin/rector');
    }

    protected abstract buildRectorCommand(filePath: string): string;
}