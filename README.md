# Script Magic - Entity Tagger for Google Docs

A Google Workspace Add-on that allows you to highlight and tag entities (acts, scenes, characters, lines, props, etc.) in stage scripts written in Google Docs.

## Features

- **Entity Highlighting**: Highlight text with different colors based on entity type
- **Multiple Entity Types**: Support for acts, scenes, characters, lines, stage directions, props, settings, and custom types
- **Tagging System**: Add custom tags/names to highlighted entities
- **Entity Management**: View all tagged entities in your document
- **Color Coding**: Each entity type has a distinctive color for easy identification
- **Persistent Storage**: Entity data is saved with your document

## Entity Types and Colors

| Entity Type | Color | Use Case |
|-------------|-------|----------|
| Act | Light Blue | Major divisions of the play |
| Scene | Light Green | Scene divisions within acts |
| Character | Light Red | Character names and dialogue attribution |
| Line | Light Yellow | Specific memorable lines or quotes |
| Stage Direction | Light Purple | Stage directions and blocking notes |
| Prop | Light Orange | Physical objects used in the play |
| Setting | Light Cyan | Location and time references |
| Custom | Light Gray | User-defined entity types |

## Installation

### Method 1: Google Apps Script Editor (Recommended)

1. **Create a new Google Apps Script project**:
   - Go to [script.google.com](https://script.google.com)
   - Click "New Project"

2. **Set up the project**:
   - Replace the default `Code.gs` content with the code from `Code.gs` in this repository
   - Create a new file called `appsscript.json` and paste the manifest content

3. **Configure the add-on**:
   - In the Apps Script editor, click the gear icon (Project Settings)
   - Check "Show 'appsscript.json' manifest file in editor"
   - Replace the manifest content with the provided `appsscript.json`

4. **Deploy the add-on**:
   - Click "Deploy" > "New Deployment"
   - Choose type "Add-on"
   - Enter a description and click "Deploy"

5. **Install in Google Docs**:
   - Open a Google Docs document
   - Go to "Extensions" > "Apps Script"
   - Find your deployed add-on and install it

### Method 2: Developer Mode (For Development)

1. **Enable Google Apps Script API**:
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Enable the Google Apps Script API

2. **Use clasp (Command Line Apps Script Projects)**:
   ```bash
   npm install -g @google/clasp
   clasp login
   clasp create --type standalone --title "Script Magic Entity Tagger"
   clasp push
   clasp deploy
   ```

## Usage

### Basic Highlighting

1. **Open your stage script** in Google Docs
2. **Launch the add-on**:
   - Go to "Extensions" > "Script Magic - Entity Tagger"
3. **Select text** you want to tag in your document
4. **Choose entity type** from the dropdown menu
5. **Add optional tag** (e.g., character name, prop description)
6. **Click "Highlight Selected Text"**

### Example Workflow for a Stage Script

```
THE TEMPEST - Act I, Scene 1

[Highlight "Act I, Scene 1" as Scene with tag "Opening Storm"]

BOATSWAIN: Heigh, my hearts! Cheerly, cheerly, my hearts!
[Highlight "BOATSWAIN:" as Character with tag "Boatswain"]
[Highlight the dialogue as Line]

[A tempestuous noise of thunder and lightning heard.]
[Highlight stage direction as Stage Direction]

Enter ALONSO, SEBASTIAN, ANTONIO, FERDINAND, GONZALO, and others.
[Highlight character entrances as Stage Direction]
[Highlight character names as Character with respective tags]
```

### Advanced Features

#### Viewing All Entities
- Click "View All Entities" to see a summary of all tagged elements
- Each entity shows its type, tag, and a preview of the highlighted text

#### Managing Highlights
- Use "Clear All Highlights" to remove all highlighting and entity data
- Note: This action cannot be undone

#### Custom Entity Types
- Select "Custom" from the entity type dropdown
- Enter your custom entity type name (e.g., "Soliloquy", "Aside", "Chorus")

## File Structure

```
script-magic/
├── appsscript.json     # Manifest file with permissions and configuration
├── Code.gs             # Main Apps Script code with all functionality
└── README.md           # This documentation file
```

## Technical Details

### Permissions Required

- `https://www.googleapis.com/auth/documents.currentonly`: Read and modify the current document
- `https://www.googleapis.com/auth/script.locale`: Access user's locale for internationalization

### Data Storage

Entity data is stored using Google Apps Script's `PropertiesService.getDocumentProperties()`, which means:
- Data is tied to the specific document
- Data persists across editing sessions
- Data is only accessible to users with edit permissions to the document

### Color Implementation

Highlights are applied using the Google Docs API's `setBackgroundColor()` method with predefined hex color codes for consistency and readability.

## Troubleshooting

### Common Issues

**"No active document found" error**:
- Make sure you're running the add-on from within a Google Docs document
- Refresh the document and try again

**"Please select text to highlight" warning**:
- Ensure you have text selected in the document before clicking the highlight button
- The selection must contain actual text content (not just images or other elements)

**Add-on not appearing in Extensions menu**:
- Check that the add-on was properly deployed
- Verify that you have the necessary permissions
- Try refreshing the Google Docs page

### Performance Considerations

- Large documents with many highlights may take longer to process
- The "Clear All Highlights" function processes all text elements in the document
- Entity data is stored as JSON, so very large numbers of entities may impact performance

## Contributing

### Development Setup

1. Fork this repository
2. Set up the Google Apps Script project using the installation instructions
3. Make your changes in the Apps Script editor
4. Test thoroughly with different document types and content
5. Submit a pull request with a description of your changes

### Code Style

- Use descriptive function and variable names
- Add JSDoc comments for all functions
- Follow Google Apps Script best practices
- Test error handling for edge cases

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Changelog

### Version 1.0.0
- Initial release
- Basic entity highlighting functionality
- Support for 8 predefined entity types
- Custom entity type support
- Entity viewing and management
- Document-specific data storage

## Support

For issues, questions, or feature requests, please:
1. Check the troubleshooting section above
2. Search existing issues in the repository
3. Create a new issue with detailed information about your problem

## Acknowledgments

- Built using Google Apps Script and Google Workspace Add-ons framework
- Inspired by the need for better script analysis tools in theatrical productions
- Color scheme designed for accessibility and readability