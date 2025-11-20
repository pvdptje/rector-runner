import { BaseRectorCommand } from './BaseRectorCommand';
import * as path from 'path'; 

export class ProcessFolderCommand extends BaseRectorCommand {
    protected buildRectorCommand(filePath: string): string {
        const folderPath = path.dirname(filePath);
        return `vendor/bin/rector process "${folderPath}"`;
    }
}

export class DryRunFolderCommand extends BaseRectorCommand {
    protected buildRectorCommand(filePath: string): string {
        const folderPath = path.dirname(filePath);
        return `vendor/bin/rector process "${folderPath}" --dry-run`;
    }
}