/**
 * Script Magic - Entity Tagger for Google Docs
 * Allows highlighting and tagging entities in stage scripts
 */

/**
 * Callback for rendering the main card.
 * @return {CardService.Card} The card to show to the user.
 */
function onHomepage() {
  return createMainCard();
}

/**
 * Callback for when file scope is granted.
 * @return {CardService.Card} The card to show to the user.
 */
function onFileScopeGranted() {
  return createMainCard();
}

/**
 * Creates the main card for the add-on.
 * @return {CardService.Card} The main card.
 */
function createMainCard() {
  var builder = CardService.newCardBuilder();
  
  builder.setHeader(CardService.newCardHeader()
    .setTitle('Script Magic')
    .setSubtitle('Entity Tagger')
    .setImageUrl('https://developers.google.com/workspace/add-ons/images/generic-workspace-logo.png'));

  // Entity type selection
  var entityTypeSection = CardService.newCardSection()
    .setHeader('Entity Type');
  
  var entityDropdown = CardService.newSelectionInput()
    .setType(CardService.SelectionInputType.DROPDOWN)
    .setTitle('Select Entity Type')
    .setFieldName('entity_type')
    .addItem('Act', 'act', false)
    .addItem('Scene', 'scene', false)
    .addItem('Character', 'character', false)
    .addItem('Line', 'line', false)
    .addItem('Stage Direction', 'stage_direction', false)
    .addItem('Prop', 'prop', false)
    .addItem('Setting', 'setting', false)
    .addItem('Custom', 'custom', false);
  
  entityTypeSection.addWidget(entityDropdown);
  
  // Custom entity input (only shown when Custom is selected)
  var customEntityInput = CardService.newTextInput()
    .setFieldName('custom_entity')
    .setTitle('Custom Entity Type')
    .setHint('Enter custom entity type name');
  
  entityTypeSection.addWidget(customEntityInput);
  
  // Tag input
  var tagInput = CardService.newTextInput()
    .setFieldName('entity_tag')
    .setTitle('Entity Tag/Name')
    .setHint('Optional: Enter a specific name or identifier');
  
  entityTypeSection.addWidget(tagInput);
  
  // Action buttons
  var highlightButton = CardService.newTextButton()
    .setText('Highlight Selected Text')
    .setOnClickAction(CardService.newAction()
      .setFunctionName('highlightSelectedText'));
  
  var viewEntitiesButton = CardService.newTextButton()
    .setText('View All Entities')
    .setOnClickAction(CardService.newAction()
      .setFunctionName('viewAllEntities'));
  
  var clearHighlightsButton = CardService.newTextButton()
    .setText('Clear All Highlights')
    .setOnClickAction(CardService.newAction()
      .setFunctionName('clearAllHighlights'));
  
  entityTypeSection.addWidget(highlightButton);
  entityTypeSection.addWidget(viewEntitiesButton);
  entityTypeSection.addWidget(clearHighlightsButton);
  
  builder.addSection(entityTypeSection);
  
  // Instructions section
  var instructionsSection = CardService.newCardSection()
    .setHeader('Instructions');
  
  var instructions = CardService.newTextParagraph()
    .setText('1. Select text in your document\n' +
             '2. Choose an entity type\n' +
             '3. Optionally add a tag/name\n' +
             '4. Click "Highlight Selected Text"\n\n' +
             'Colors:\n' +
             '• Act: Blue\n' +
             '• Scene: Green\n' +
             '• Character: Red\n' +
             '• Line: Yellow\n' +
             '• Stage Direction: Purple\n' +
             '• Prop: Orange\n' +
             '• Setting: Cyan\n' +
             '• Custom: Gray');
  
  instructionsSection.addWidget(instructions);
  builder.addSection(instructionsSection);
  
  return builder.build();
}

/**
 * Highlights the selected text with the chosen entity type.
 * @param {Object} e The event object from the form submission.
 * @return {CardService.ActionResponse} The response to show to the user.
 */
function highlightSelectedText(e) {
  try {
    var doc = DocumentApp.getActiveDocument();
    if (!doc) {
      throw new Error('No active document found');
    }
    
    var selection = doc.getSelection();
    if (!selection) {
      return CardService.newActionResponseBuilder()
        .setNotification(CardService.newNotification()
          .setText('Please select text to highlight')
          .setType(CardService.NotificationType.WARNING))
        .build();
    }
    
    var entityType = e.formInput.entity_type;
    var customEntity = e.formInput.custom_entity;
    var entityTag = e.formInput.entity_tag || '';
    
    // Use custom entity type if selected
    if (entityType === 'custom' && customEntity) {
      entityType = customEntity;
    }
    
    if (!entityType) {
      return CardService.newActionResponseBuilder()
        .setNotification(CardService.newNotification()
          .setText('Please select an entity type')
          .setType(CardService.NotificationType.WARNING))
        .build();
    }
    
    var elements = selection.getSelectedElements();
    var color = getEntityColor(entityType);
    var highlightedCount = 0;
    
    for (var i = 0; i < elements.length; i++) {
      var element = elements[i];
      var text = element.getElement().asText();
      
      if (element.isPartial()) {
        text.setBackgroundColor(element.getStartOffset(), element.getEndOffsetInclusive(), color);
      } else {
        text.setBackgroundColor(color);
      }
      highlightedCount++;
    }
    
    // Store entity information in document properties
    storeEntityData(selection, entityType, entityTag);
    
    var message = 'Highlighted ' + highlightedCount + ' text element(s) as "' + entityType + '"';
    if (entityTag) {
      message += ' with tag "' + entityTag + '"';
    }
    
    return CardService.newActionResponseBuilder()
      .setNotification(CardService.newNotification()
        .setText(message)
        .setType(CardService.NotificationType.INFO))
      .build();
      
  } catch (error) {
    return CardService.newActionResponseBuilder()
      .setNotification(CardService.newNotification()
        .setText('Error: ' + error.message)
        .setType(CardService.NotificationType.ERROR))
      .build();
  }
}

/**
 * Gets the color for a specific entity type.
 * @param {string} entityType The type of entity.
 * @return {string} The hex color code.
 */
function getEntityColor(entityType) {
  var colors = {
    'act': '#E3F2FD',        // Light Blue
    'scene': '#E8F5E8',      // Light Green
    'character': '#FFEBEE',  // Light Red
    'line': '#FFF9C4',       // Light Yellow
    'stage_direction': '#F3E5F5', // Light Purple
    'prop': '#FFF3E0',       // Light Orange
    'setting': '#E0F7FA',    // Light Cyan
    'custom': '#F5F5F5'      // Light Gray
  };
  
  return colors[entityType] || colors['custom'];
}

/**
 * Stores entity data in document properties.
 * @param {DocumentApp.Range} selection The selected range.
 * @param {string} entityType The entity type.
 * @param {string} entityTag The entity tag.
 */
function storeEntityData(selection, entityType, entityTag) {
  var doc = DocumentApp.getActiveDocument();
  var properties = PropertiesService.getDocumentProperties();
  
  var entities = {};
  try {
    var existingEntities = properties.getProperty('script_entities');
    if (existingEntities) {
      entities = JSON.parse(existingEntities);
    }
  } catch (e) {
    // Initialize empty entities object if parsing fails
    entities = {};
  }
  
  var entityId = Utilities.getUuid();
  var elements = selection.getSelectedElements();
  var textContent = '';
  
  for (var i = 0; i < elements.length; i++) {
    var element = elements[i];
    var text = element.getElement().asText();
    
    if (element.isPartial()) {
      textContent += text.getText().substring(element.getStartOffset(), element.getEndOffsetInclusive() + 1);
    } else {
      textContent += text.getText();
    }
  }
  
  entities[entityId] = {
    type: entityType,
    tag: entityTag,
    text: textContent,
    timestamp: new Date().toISOString()
  };
  
  properties.setProperty('script_entities', JSON.stringify(entities));
}

/**
 * Views all tagged entities in the document.
 * @return {CardService.ActionResponse} The response showing all entities.
 */
function viewAllEntities() {
  try {
    var properties = PropertiesService.getDocumentProperties();
    var entitiesData = properties.getProperty('script_entities');
    
    if (!entitiesData) {
      return CardService.newActionResponseBuilder()
        .setNotification(CardService.newNotification()
          .setText('No entities found in this document')
          .setType(CardService.NotificationType.INFO))
        .build();
    }
    
    var entities = JSON.parse(entitiesData);
    var entityList = [];
    
    for (var id in entities) {
      var entity = entities[id];
      var displayText = entity.type.toUpperCase();
      if (entity.tag) {
        displayText += ': ' + entity.tag;
      }
      displayText += '\n"' + entity.text.substring(0, 50);
      if (entity.text.length > 50) {
        displayText += '...';
      }
      displayText += '"';
      
      entityList.push(displayText);
    }
    
    var card = CardService.newCardBuilder()
      .setHeader(CardService.newCardHeader()
        .setTitle('Tagged Entities')
        .setSubtitle(Object.keys(entities).length + ' entities found'))
      .addSection(CardService.newCardSection()
        .addWidget(CardService.newTextParagraph()
          .setText(entityList.join('\n\n─────────────\n\n'))))
      .build();
    
    return CardService.newActionResponseBuilder()
      .setNavigation(CardService.newNavigation().pushCard(card))
      .build();
      
  } catch (error) {
    return CardService.newActionResponseBuilder()
      .setNotification(CardService.newNotification()
        .setText('Error viewing entities: ' + error.message)
        .setType(CardService.NotificationType.ERROR))
      .build();
  }
}

/**
 * Clears all highlights from the document.
 * @return {CardService.ActionResponse} The response after clearing highlights.
 */
function clearAllHighlights() {
  try {
    var doc = DocumentApp.getActiveDocument();
    var body = doc.getBody();
    
    // Clear all background colors
    var textElements = body.getDescendants(DocumentApp.ElementType.TEXT);
    var clearedCount = 0;
    
    for (var i = 0; i < textElements.length; i++) {
      var textElement = textElements[i].asText();
      var text = textElement.getText();
      
      if (text.length > 0) {
        textElement.setBackgroundColor(null);
        clearedCount++;
      }
    }
    
    // Clear stored entity data
    PropertiesService.getDocumentProperties().deleteProperty('script_entities');
    
    return CardService.newActionResponseBuilder()
      .setNotification(CardService.newNotification()
        .setText('Cleared highlights from ' + clearedCount + ' text elements and removed all entity data')
        .setType(CardService.NotificationType.INFO))
      .build();
      
  } catch (error) {
    return CardService.newActionResponseBuilder()
      .setNotification(CardService.newNotification()
        .setText('Error clearing highlights: ' + error.message)
        .setType(CardService.NotificationType.ERROR))
      .build();
  }
}