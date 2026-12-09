import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uiDir = path.join(__dirname, 'client/src/components/ui');

// Map of incorrect imports to correct imports
const importMappings = {
  'radix-ui/react-accordion': 'AccordionPrimitive',
  'radix-ui/react-alert-dialog': 'AlertDialogPrimitive',
  'radix-ui/react-avatar': 'AvatarPrimitive',
  'radix-ui/react-checkbox': 'CheckboxPrimitive',
  'radix-ui/react-collapsible': 'CollapsiblePrimitive',
  'radix-ui/react-context-menu': 'ContextMenuPrimitive',
  'radix-ui/react-dialog': 'DialogPrimitive',
  'radix-ui/react-dropdown-menu': 'DropdownMenuPrimitive',
  'radix-ui/react-hover-card': 'HoverCardPrimitive',
  'radix-ui/react-label': 'LabelPrimitive',
  'radix-ui/react-menubar': 'MenubarPrimitive',
  'radix-ui/react-navigation-menu': 'NavigationMenuPrimitive',
  'radix-ui/react-popover': 'PopoverPrimitive',
  'radix-ui/react-progress': 'ProgressPrimitive',
  'radix-ui/react-radio-group': 'RadioGroupPrimitive',
  'radix-ui/react-scroll-area': 'ScrollAreaPrimitive',
  'radix-ui/react-select': 'SelectPrimitive',
  'radix-ui/react-separator': 'SeparatorPrimitive',
  'radix-ui/react-slider': 'SliderPrimitive',
  'radix-ui/react-switch': 'SwitchPrimitive',
  'radix-ui/react-tabs': 'TabsPrimitive',
  'radix-ui/react-toggle': 'TogglePrimitive',
  'radix-ui/react-toggle-group': 'ToggleGroupPrimitive',
  'radix-ui/react-tooltip': 'TooltipPrimitive',
  'radix-ui/react-aspect-ratio': 'AspectRatioPrimitive',
  'radix-ui/react-form': 'FormPrimitive',
  'radix-ui/react-sheet': 'SheetPrimitive',
};

const files = fs.readdirSync(uiDir);

files.forEach((file) => {
  if (file.endsWith('.jsx')) {
    const filePath = path.join(uiDir, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    let modified = false;

    // Fix all radix-ui imports
    for (const [incorrectImport, correctName] of Object.entries(importMappings)) {
      const incorrectPattern = new RegExp(
        `import \\* as ${incorrectImport.replace(/\//g, '\\/')} from "@radix-ui\\/${incorrectImport.split('/')[1]}"`,
        'g'
      );
      const correctImport = `import * as ${correctName} from "@radix-ui/${incorrectImport.split('/')[1]}"`;

      if (content.match(incorrectPattern)) {
        content = content.replace(incorrectPattern, correctImport);
        modified = true;
        console.log(`Fixed ${file}: ${incorrectImport} -> ${correctName}`);
      }
    }

    if (modified) {
      fs.writeFileSync(filePath, content, 'utf-8');
    }
  }
});

console.log('Done fixing radix imports!');
