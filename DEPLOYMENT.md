# Deployment Guide

This guide will walk you through deploying the Script Magic Entity Tagger add-on to Google Workspace.

## Prerequisites

- Google account with access to Google Apps Script
- Basic familiarity with Google Docs and Google Apps Script

## Step-by-Step Deployment

### 1. Create Google Apps Script Project

1. Go to [script.google.com](https://script.google.com)
2. Click "New Project"
3. You'll see a default `Code.gs` file with some sample code

### 2. Set Up Project Files

1. **Replace Code.gs content**:
   - Delete all existing content in `Code.gs`
   - Copy and paste the entire content from `Code.gs` in this repository

2. **Create the manifest file**:
   - In the Apps Script editor, click the gear icon (⚙️) for "Project Settings"
   - Check the box "Show 'appsscript.json' manifest file in editor"
   - Click the "appsscript.json" file in the file list
   - Replace its content with the content from `appsscript.json` in this repository

3. **Rename your project**:
   - Click "Untitled project" at the top
   - Rename it to "Script Magic - Entity Tagger"

### 3. Test the Add-on

1. **Save your project**: Press `Ctrl+S` (or `Cmd+S` on Mac)

2. **Test in the editor**:
   - Click the "Run" button (▶️) next to the function dropdown
   - Select `onHomepage` function and click "Run"
   - You may need to authorize the script (see Authorization section below)

### 4. Authorization Process

When you first run the script, Google will ask for permissions:

1. Click "Review Permissions"
2. Select your Google account
3. Click "Advanced" if you see a warning about the app not being verified
4. Click "Go to Script Magic - Entity Tagger (unsafe)"
5. Click "Allow"

**Note**: The "unsafe" warning appears because this is a custom script. This is normal for personal/development add-ons.

### 5. Deploy as Add-on

1. **Create deployment**:
   - Click "Deploy" > "New Deployment"
   - Click the gear icon (⚙️) next to "Type"
   - Select "Add-on"

2. **Configure deployment**:
   - Description: "Script Magic Entity Tagger v1.0"
   - Click "Deploy"

3. **Note the deployment details**:
   - Copy the "Deployment ID" for future updates
   - The add-on is now ready to use

### 6. Install in Google Docs

1. **Open Google Docs**:
   - Go to [docs.google.com](https://docs.google.com)
   - Open an existing document or create a new one

2. **Access the add-on**:
   - Go to "Extensions" in the menu bar
   - You should see "Script Magic - Entity Tagger" in the list
   - Click on it to launch the add-on sidebar

## Testing Your Installation

### Quick Test

1. **Create test content**:
   ```
   HAMLET - Act I, Scene 1
   
   BERNARDO: Who's there?
   
   FRANCISCO: Nay, answer me. Stand and unfold yourself.
   
   [Enter Ghost]
   ```

2. **Test highlighting**:
   - Select "HAMLET - Act I, Scene 1"
   - Choose "Scene" from the entity type dropdown
   - Add tag "Opening scene"
   - Click "Highlight Selected Text"
   - The text should be highlighted in light green

3. **Test character tagging**:
   - Select "BERNARDO:"
   - Choose "Character" from dropdown
   - Add tag "Bernardo"
   - Click "Highlight Selected Text"
   - The text should be highlighted in light red

4. **View entities**:
   - Click "View All Entities"
   - You should see a summary of your tagged entities

## Updating the Add-on

To update your deployed add-on:

1. Make changes to your code in the Apps Script editor
2. Save the project
3. Go to "Deploy" > "Manage Deployments"
4. Click the pencil icon (✏️) next to your deployment
5. Change the version to "New version"
6. Update the description
7. Click "Deploy"

## Sharing the Add-on

### For Personal Use Only
- The add-on is automatically available in all Google Docs you access with the same Google account

### For Team/Organization Use
1. **Share the Apps Script project**:
   - Click "Share" in the top-right corner of the Apps Script editor
   - Add team members' email addresses
   - Give them "Editor" access

2. **Each team member must**:
   - Access the shared Apps Script project
   - Deploy their own version following steps 5-6 above

### For Public Distribution (Advanced)
- Requires Google Workspace Marketplace publication
- Involves additional review and verification processes
- See [Google Workspace Add-ons Publishing Guide](https://developers.google.com/workspace/add-ons/how-tos/publish)

## Troubleshooting Deployment

### Common Issues

**"Script function not found" error**:
- Make sure all code is properly copied
- Verify function names match exactly
- Save the project and try again

**"Authorization required" repeatedly**:
- Clear your browser cache
- Try in an incognito/private window
- Check that all required scopes are in `appsscript.json`

**Add-on doesn't appear in Extensions menu**:
- Make sure you deployed as "Add-on" type, not "Web app"
- Refresh the Google Docs page
- Try logging out and back into your Google account

**"Access denied" errors**:
- Verify the OAuth scopes in `appsscript.json`
- Make sure you've authorized all required permissions
- Try re-deploying the add-on

### Getting Help

If you encounter issues:
1. Check the Apps Script execution log (View > Logs in Apps Script editor)
2. Look for error messages in the browser console (F12 > Console)
3. Refer to the troubleshooting section in the main README
4. Create an issue in this repository with detailed error information

## Production Considerations

### Security
- The add-on only requests minimum necessary permissions
- Data is stored in document properties (not external servers)
- Only users with document edit access can view entity data

### Performance
- Large documents may take longer to process
- Consider breaking very large scripts into multiple documents
- The "Clear All Highlights" function processes all text in the document

### Backup
- Entity data is tied to the document
- Regular document backups will preserve entity information
- Export entity data before major document restructuring

## Advanced Configuration

### Customizing Colors
To modify entity colors, edit the `getEntityColor()` function in `Code.gs`:

```javascript
function getEntityColor(entityType) {
  var colors = {
    'act': '#E3F2FD',        // Your custom color
    'scene': '#E8F5E8',      // Your custom color
    // ... etc
  };
  return colors[entityType] || colors['custom'];
}
```

### Adding New Entity Types
To add new predefined entity types, modify the dropdown in the `createMainCard()` function:

```javascript
var entityDropdown = CardService.newSelectionInput()
  // ... existing items
  .addItem('Your New Type', 'your_new_type', false);
```

Then add the corresponding color in `getEntityColor()`.

This completes the deployment guide. Your Script Magic Entity Tagger should now be ready for use!