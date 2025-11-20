import * as vscode from 'vscode';
import { ProcessFileCommand, DryRunFileCommand } from './commands/FileCommands';
import { ProcessFolderCommand, DryRunFolderCommand } from './commands/FolderCommands';
import { ListRulesCommand } from './commands/UtilityCommands';
import { DryRunCommand, ProcessCommand } from './commands/DefaultCommands';

export function activate(context: vscode.ExtensionContext) {
    
    const register = (id: string, commandClass: any) => {
        let disposable = vscode.commands.registerCommand(id, () => {
            new commandClass().handle();
        });
        context.subscriptions.push(disposable);
    };

    register('GoRector.processFile', ProcessFileCommand);
    register('GoRector.dryRunFile', DryRunFileCommand);
    register('GoRector.processFolder', ProcessFolderCommand);
    register('GoRector.dryRunFolder', DryRunFolderCommand);
    register('GoRector.listRules', ListRulesCommand);
    register('GoRector.process', ProcessCommand);
	register('GoRector.dryRun', DryRunCommand);

    console.log('Rector Runner is ready to refactor!');
}

export function deactivate() {}