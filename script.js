
/* Digital Card Library Version 0.1 */

// MARK: - Elements - Sidebar

const sidebarItems = document.querySelectorAll(".sidebar-item");

const collectionList = document.getElementById("collectionList");
const collectionForm = document.getElementById("collectionForm");
const collectionNameInput = document.getElementById("collectionNameInput");

const addCollectionButton = document.getElementById("addCollectionButton");
const deleteCollectionButton = document.getElementById("deleteCollectionButton");

// MARK: - Elements - Library

const libraryContent = document.querySelector(".library-content");
const libraryTitle = document.getElementById("libraryTitle");
const cardCount = document.getElementById("cardCount");

const searchInput = document.getElementById("searchInput");

const emptyState = document.getElementById("emptyState");
const emptyStateTitle = document.getElementById("emptyStateTitle");
const emptyStateDescription = document.getElementById("emptyStateDescription");

// MARK: - Elements - Statistics

const statisticsPanel = document.createElement("section");
const statisticsContent = document.createElement("div");
const statisticsCollectionFilter = document.createElement("select");

// MARK: - Elements - Card Views

const cardGrid = document.getElementById("cardGrid");
const cardList = document.getElementById("cardList");
const cardListBody = document.getElementById("cardListBody");

const gridViewButton = document.getElementById("gridViewButton");
const listViewButton = document.getElementById("listViewButton");

// MARK: - Elements - Filter Popover

const filterContainer = document.getElementById("filterContainer");
const filterButton = document.getElementById("filterButton");
const filterPopover = document.getElementById("filterPopover");
const filterIndicator = document.getElementById("filterIndicator");
const resetFiltersButton = document.getElementById("resetFiltersButton");

// MARK: - Elements - Filter Fields

const filterCollection = document.getElementById("filterCollection");
const filterSet = document.getElementById("filterSet");
const filterLanguage = document.getElementById("filterLanguage");
const filterRarity = document.getElementById("filterRarity");
const filterCondition = document.getElementById("filterCondition");
const filterGrading = document.getElementById("filterGrading");

// MARK: - Elements - Sorting

const sortBy = document.getElementById("sortBy");
const sortAscendingButton = document.getElementById("sortAscendingButton");
const sortDescendingButton = document.getElementById("sortDescendingButton");

// MARK: - Elements - Card Inspector

const addCardButton = document.getElementById("addCardButton");
const cardInspector = document.getElementById("cardInspector");
const inspectorTitle = document.getElementById("inspectorTitle");
const closeInspectorButton = document.getElementById("closeInspectorButton");
const cardForm = document.getElementById("cardForm");
const cancelCardButton = document.getElementById("cancelCardButton");
const saveCardButton = document.getElementById("saveCardButton");

// MARK: - Elements - Card Information

const cardNameInput = document.getElementById("cardNameInput");
const cardNumberInput = document.getElementById("cardNumberInput");
const cardSetInput = document.getElementById("cardSetInput");
const cardCollectionInput = document.getElementById("cardCollectionInput");
const cardLanguageInput = document.getElementById("cardLanguageInput");
const cardRarityInput = document.getElementById("cardRarityInput");
const cardConditionInput = document.getElementById("cardConditionInput");

// MARK: - Elements - Card Value

const cardPurchasePriceInput = document.getElementById("cardPurchasePriceInput");
const cardCurrentValueInput = document.getElementById("cardCurrentValueInput");

// MARK: - Elements - Card Grading

const cardGradingCompanyInput = document.getElementById("cardGradingCompanyInput");
const cardGradeInput = document.getElementById("cardGradeInput");

// MARK: - Elements - Card Notes

const cardNotesInput = document.getElementById("cardNotesInput");

// MARK: - Elements - Card Images

const frontImageButton = document.getElementById("frontImageButton");
const backImageButton = document.getElementById("backImageButton");
const cardImageUpload = document.getElementById("cardImageUpload");
const imageUploadTitle = document.getElementById("imageUploadTitle");

const imageUploadIcon = cardImageUpload.querySelector("svg");
const imageUploadDescription = cardImageUpload.querySelector(".image-upload-description");

// MARK: - Elements - Dynamic Image Controls

const cardImageFileInput = document.createElement("input");
const inspectorCardImage = document.createElement("img");

const cardImageActions = document.createElement("div");
const replaceCardImageButton = document.createElement("button");
const removeCardImageButton = document.createElement("button");

const cardImageStatus = document.createElement("div");

// MARK: - Elements - Card Validation

const cardValidationMessage = document.createElement("div");

// MARK: - Elements - Card Actions

const deleteCardButton = document.createElement("button");
const editCardButton = document.createElement("button");

// MARK: - Elements - Export

const exportButton = document.createElement("button");
const exportPopover = document.createElement("div");
exportPopover.hidden = true;
const exportScope = document.createElement("select");
const exportCount = document.createElement("div");
const exportTextButton = document.createElement("button");
const exportCSVButton = document.createElement("button");
const exportCopyButton = document.createElement("button");
const exportStatus = document.createElement("div");

// MARK: - Elements - Backup

const backupFileInput = document.createElement("input");

// MARK: - Elements - Confirmation Dialog

const confirmationDialog = document.createElement("dialog");

const confirmationDialogIcon = document.createElement("div");
const confirmationDialogTitle = document.createElement("h2");
const confirmationDialogDescription = document.createElement("p");
const confirmationDialogName = document.createElement("strong");

const confirmationCancelButton = document.createElement("button");
const confirmationActionButton = document.createElement("button");

// MARK: - Application State

let activeView = "All Cards";
let activeCollection = null;

let nextCollectionId = 1;
let nextCardId = 1;

let activeCardViewMode = "grid";
let activeSortDirection = "asc";
let activeCardImageSide = "front";

const collections = [];

// MARK: - Storage State

const libraryDatabaseName = "DigitalCardLibrary";
const libraryDatabaseVersion = 1;

let libraryDatabase = null;
let storageTransactionActive = false;
let storageWarningShown = false;

const pendingCollectionRecords = new Map();
const pendingCardRecords = new Map();

// MARK: - Card Selection State

const selectedCardIds = new Set();

// MARK: - Card Inspector State

let cardInspectorMode = "add";
let editingCardId = null;

// MARK: - Confirmation Dialog State

let pendingConfirmationAction = null;
let pendingConfirmationCardId = null;

let pendingDeleteCardIds = [];
let pendingDeleteCollectionId = null;

// MARK: - Backup State

let pendingRestoreBackup = null;
let backupImportActive = false;

// MARK: - Card Image State

let pendingImageSide = "front";

let cardImageDrafts = {
    front: createCardImageDraft(),
    back: createCardImageDraft()
};

// MARK: - Dropdown State

const customDropdowns = new Map();

let activeDropdown = null;
let activeDropdownOptionIndex = -1;

// MARK: - Dropdown Overlay

const floatingDropdownMenu = document.createElement("div");

floatingDropdownMenu.id = "floatingDropdownMenu";
floatingDropdownMenu.className = "floating-dropdown-menu";
floatingDropdownMenu.hidden = true;
floatingDropdownMenu.setAttribute("role", "listbox");

// MARK: - Filter Fields

const filterFields = [
    filterCollection,
    filterSet,
    filterLanguage,
    filterRarity,
    filterCondition,
    filterGrading
];

// MARK: - Sidebar Navigation

function selectSidebarItem(item, collection = null) {

    const nextView = item.textContent.trim();
    const viewChanged = activeView !== nextView || activeCollection !== collection;

    document.querySelectorAll(".sidebar-item").forEach(sidebarItem => {
        sidebarItem.classList.remove("active");
    });

    item.classList.add("active");

    activeView = nextView;
    activeCollection = collection;

    if (viewChanged) {
        clearCardSelection();
        clearFilterSelections();
        closeFilterPopover();
    }

    updateLibraryView();
    updateCollectionActions();

}

// MARK: - Library View

function updateLibraryView() {

    closeExportPopover();

    libraryTitle.textContent = activeView;

    const statisticsActive = activeCollection === null && activeView === "Statistics";

    filterButton.disabled = statisticsActive;
    searchInput.disabled = statisticsActive;

    statisticsPanel.hidden = !statisticsActive;

    if (statisticsActive) {

        cardCount.textContent = "";

        emptyState.hidden = true;
        cardGrid.hidden = true;
        cardList.hidden = true;

        clearCardSelection();
        closeFilterPopover();

        renderStatistics();

        return;

    }

    const libraryEntries = getLibraryEntries();

    updateFilterOptions(libraryEntries);

    const visibleCards = getVisibleCards(libraryEntries);

    updateCardCount(visibleCards.length);
    validateCardSelection(visibleCards);
    updateEmptyState(libraryEntries.length, visibleCards.length);
    updateFilterIndicator();
    renderCardLibrary(visibleCards);

}

// MARK: - Card Count

function updateCardCount(count = null) {

    if (activeCollection === null && activeView === "Statistics") {

        cardCount.textContent = "";

        return;

    }

    const visibleCount = count === null ? getVisibleCards(getLibraryEntries()).length : count;
    const selectionCount = selectedCardIds.size;

    const favoritesActive = activeCollection === null && activeView === "Favorites";

    const label = favoritesActive ? (visibleCount === 1 ? "Favorite" : "Favorites") : (visibleCount === 1 ? "Card" : "Cards");

    const countText = `${visibleCount} ${label}`;

    cardCount.textContent = selectionCount > 0 ? `${countText} · ${selectionCount} Selected` : countText;

}

// MARK: - Library Empty State

function updateEmptyState(totalCount, visibleCount) {

    emptyState.hidden = visibleCount !== 0;

    if (visibleCount !== 0) {
        return;
    }

    if (totalCount > 0) {

        emptyStateTitle.textContent = "No matching cards";
        emptyStateDescription.textContent = "Try changing your search or filters.";

        return;

    }

    if (activeCollection === null && activeView === "Favorites") {

        emptyStateTitle.textContent = "No favorites yet";
        emptyStateDescription.textContent = "Your favorite cards will appear here.";

        return;

    }

    emptyStateTitle.textContent = "Your library is empty";
    emptyStateDescription.textContent = "Add your first card to start your collection.";

}

// MARK: - Card Library Data

function getLibraryEntries() {

    if (activeCollection !== null) {

        return activeCollection.cards.map(card => ({
            card: card,
            collection: activeCollection
        }));

    }

    const entries = collections.flatMap(collection => {

        return collection.cards.map(card => ({
            card: card,
            collection: collection
        }));

    });

    if (activeView === "Favorites") {

        return entries.filter(entry => {
            return entry.card.isFavorite === true;
        });

    }

    return entries;

}

// MARK: - Card Search

function applyCardSearch(entries) {

    const query = searchInput.value.trim().toLowerCase();

    if (query === "") {
        return entries;
    }

    const searchTerms = query.split(/\s+/);

    return entries.filter(entry => {

        const card = entry.card;

        const searchValues = [
            card.name,
            card.number,
            card.set,
            entry.collection.name,
            card.language,
            card.rarity,
            card.condition
        ];

        const searchText = searchValues.map(value => {
            return String(value ?? "").toLowerCase();
        }).join(" ");

        return searchTerms.every(term => {
            return searchText.includes(term);
        });

    });

}

// MARK: - Visible Cards

function getVisibleCards(entries) {

    const filteredEntries = applyCardFilters(entries);
    const searchedEntries = applyCardSearch(filteredEntries);
    const cards = searchedEntries.map(entry => entry.card);

    return sortCards(cards);

}

// MARK: - Card Entry Lookup

function getCardEntryById(cardId) {

    if (cardId === null) {
        return null;
    }

    for (const collection of collections) {

        const card = collection.cards.find(item => {
            return item.id === cardId;
        });

        if (card) {

            return {
                card: card,
                collection: collection
            };

        }

    }

    return null;

}

// MARK: - Selected Card Entries

function getSelectedCardEntries() {

    return Array.from(selectedCardIds)
        .map(cardId => getCardEntryById(cardId))
        .filter(entry => entry !== null);

}

// MARK: - Single Selected Card

function getSingleSelectedCardId() {

    if (selectedCardIds.size !== 1) {
        return null;
    }

    return selectedCardIds.values().next().value;

}

// MARK: - Multiple Selection Modifier

function hasMultipleSelectionModifier(event) {

    return event.metaKey || event.ctrlKey;

}

// MARK: - Card Selection

function selectCard(cardId, multiple = false) {

    if (confirmationDialog.open) {
        return;
    }

    const entry = getCardEntryById(cardId);

    if (entry === null) {
        return;
    }

    const editingActive = !cardInspector.hidden && cardInspectorMode === "edit";

    if (editingActive && editingCardId !== cardId) {

        requestEditCardSwitch(cardId);

        return;

    }

    const multipleAllowed = multiple && cardInspector.hidden;

    if (multipleAllowed) {

        if (selectedCardIds.has(cardId)) {
            selectedCardIds.delete(cardId);
        } else {
            selectedCardIds.add(cardId);
        }

    } else {

        selectedCardIds.clear();
        selectedCardIds.add(cardId);

    }

    updateCardSelectionControls();

}

// MARK: - Card Selection Clear

function clearCardSelection() {

    selectedCardIds.clear();

    updateCardSelectionControls();

}

// MARK: - Card Selection Validation

function validateCardSelection(visibleCards) {

    const visibleCardIds = new Set(visibleCards.map(card => card.id));

    for (const cardId of selectedCardIds) {

        if (!visibleCardIds.has(cardId)) {
            selectedCardIds.delete(cardId);
        }

    }

}

// MARK: - Card Selection Controls

function updateCardSelectionControls() {

    const items = libraryContent.querySelectorAll("[data-card-id]");

    items.forEach(item => {

        const selected = selectedCardIds.has(Number(item.dataset.cardId));

        item.classList.toggle("selected", selected);

        if (item.classList.contains("card-grid-item")) {

            item.setAttribute("aria-pressed", String(selected));

        } else {

            const name = item.dataset.cardName;

            item.setAttribute("aria-label", selected ? `${name}, selected` : name);

        }

    });

    updateCardCount();
    updateCardActionButtons();

}

// MARK: - Card Selection Item

function initializeCardSelectionItem(item, card) {

    item.dataset.cardId = String(card.id);
    item.dataset.cardName = card.name;

    item.tabIndex = 0;

    if (item.classList.contains("card-grid-item")) {

        item.setAttribute("role", "button");
        item.setAttribute("aria-label", card.name);
        item.setAttribute("aria-pressed", "false");

    } else {

        item.setAttribute("aria-label", card.name);

    }

}

// MARK: - Card Selection Focus

function focusSelectedCard() {

    const container = activeCardViewMode === "grid" ? cardGrid : cardListBody;

    const cardId = selectedCardIds.values().next().value;

    const item = container.querySelector(`[data-card-id="${cardId}"]`);

    if (item !== null) {

        item.focus({ preventScroll: true });

        return;

    }

    const focusTarget = cardInspector.hidden ? addCardButton : closeInspectorButton;

    focusTarget.focus({ preventScroll: true });

}

// MARK: - Delete Card Button State

function updateDeleteCardButton() {

    const count = getSelectedCardEntries().length;

    deleteCardButton.disabled = count === 0 || !cardInspector.hidden;

    const label = count > 1 ? `Delete ${count} selected cards` : "Delete selected card";

    deleteCardButton.title = label;
    deleteCardButton.setAttribute("aria-label", label);

}

// MARK: - Edit Card Button State

function updateEditCardButton() {

    const cardId = getSingleSelectedCardId();
    const hasSingleSelection = getCardEntryById(cardId) !== null;

    editCardButton.disabled = !hasSingleSelection || !cardInspector.hidden;

    editCardButton.title = selectedCardIds.size > 1 ? "Select one card to edit" : "Edit selected card";

}

// MARK: - Card Action Buttons

function updateCardActionButtons() {

    updateDeleteCardButton();
    updateEditCardButton();

}

// MARK: - Card View Mode

function setCardViewMode(mode) {

    activeCardViewMode = mode;

    updateCardViewControls();
    updateLibraryView();

}

// MARK: - Card View Controls

function updateCardViewControls() {

    const gridActive = activeCardViewMode === "grid";
    const listActive = activeCardViewMode === "list";

    gridViewButton.classList.toggle("active", gridActive);
    listViewButton.classList.toggle("active", listActive);

    gridViewButton.setAttribute("aria-pressed", String(gridActive));
    listViewButton.setAttribute("aria-pressed", String(listActive));

}

// MARK: - Card Library Rendering

function renderCardLibrary(cards) {

    cardGrid.replaceChildren();
    cardListBody.replaceChildren();

    cardGrid.hidden = true;
    cardList.hidden = true;

    if (cards.length > 0) {

        if (activeCardViewMode === "grid") {

            cardGrid.hidden = false;

            renderCardGrid(cards);

        }

        if (activeCardViewMode === "list") {

            cardList.hidden = false;

            renderCardList(cards);

        }

    }

    updateCardSelectionControls();

}

// MARK: - Card Favorite Button Creation

function createCardFavoriteButton(card) {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "card-favorite-button";

    button.innerHTML = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m12 3 2.8 5.7 6.3.9-4.5 4.4 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.5-4.4 6.3-.9Z"/>
        </svg>
    `;

    updateCardFavoriteButton(button, card);

    button.addEventListener("click", event => {

        event.stopPropagation();

        toggleCardFavorite(card.id, button);

    });

    button.addEventListener("dblclick", event => {

        event.stopPropagation();

    });

    button.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {

            event.stopPropagation();

        }

    });

    return button;

}

// MARK: - Card Favorite Button Update

function updateCardFavoriteButton(button, card) {

    const favorite = card.isFavorite === true;

    const label = favorite ? "Remove from Favorites" : "Add to Favorites";

    button.classList.toggle("favorite", favorite);

    button.title = label;

    button.setAttribute("aria-label", `${label}: ${card.name}`);
    button.setAttribute("aria-pressed", String(favorite));

}

// MARK: - Card Favorite Toggle

function toggleCardFavorite(cardId, button) {

    const entry = getCardEntryById(cardId);

    if (entry === null) {
        return;
    }

    entry.card.isFavorite = !entry.card.isFavorite;

    persistLibraryChanges({ updatedCards: [entry] });

    updateCardFavoriteButton(button, entry.card);

    const favoritesActive = activeCollection === null && activeView === "Favorites";

    if (favoritesActive) {

        updateLibraryView();

    }

}

// MARK: - Card Flip Button Creation

function createCardFlipButton(card, preview) {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "card-flip-button";

    button.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20 7v5h-5"/>
            <path d="M4 17v-5h5"/>
            <path d="M5.5 8a7 7 0 0 1 11.6-2.6L20 12"/>
            <path d="M18.5 16a7 7 0 0 1-11.6 2.6L4 12"/>
        </svg>
    `;

    let showingBack = false;

    updateCardFlipButton(button, card, showingBack);

    button.addEventListener("click", event => {

        event.stopPropagation();

        if (confirmationDialog.open) {
            return;
        }

        showingBack = !showingBack;

        updateCardPreviewSide(preview, card, showingBack);
        updateCardFlipButton(button, card, showingBack);

    });

    button.addEventListener("dblclick", event => {

        event.stopPropagation();

    });

    button.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {

            event.stopPropagation();

        }

    });

    return button;

}

// MARK: - Card Flip Button Update

function updateCardFlipButton(button, card, showingBack) {

    const label = showingBack ? "Show front side" : "Show back side";

    button.title = label;
    button.setAttribute("aria-label", `${label}: ${card.name}`);
    button.classList.toggle("showing-back", showingBack);

}

// MARK: - Card Preview Side Update

function updateCardPreviewSide(preview, card, showingBack) {

    const imageData = showingBack ? card.backImage : card.frontImage;
    const currentImage = preview.querySelector("img");
    const currentPlaceholder = preview.querySelector(".card-preview-placeholder");

    if (imageData) {

        const image = currentImage ?? document.createElement("img");

        image.src = imageData;
        image.alt = `${card.name} - ${showingBack ? "Back" : "Front"}`;
        image.loading = "lazy";
        image.draggable = false;

        if (currentPlaceholder !== null) {

            currentPlaceholder.remove();

        }

        if (currentImage === null) {

            preview.prepend(image);

        }

    } else {

        if (currentImage !== null) {

            currentImage.remove();

        }

        if (currentPlaceholder === null) {

            const placeholder = document.createElement("span");

            placeholder.className = "card-preview-placeholder";
            placeholder.textContent = "No Image";

            preview.prepend(placeholder);

        }

    }

}

// MARK: - Card Preview Creation

function createCardPreview(card) {

    const preview = document.createElement("div");

    preview.className = "card-preview";

    if (card.frontImage) {

        const image = document.createElement("img");

        image.src = card.frontImage;
        image.alt = card.name;
        image.loading = "lazy";
        image.draggable = false;

        preview.appendChild(image);

    } else {

        const placeholder = document.createElement("span");

        placeholder.className = "card-preview-placeholder";
        placeholder.textContent = "No Image";

        preview.appendChild(placeholder);

    }

    return preview;

}

// MARK: - Card Grid Rendering

function renderCardGrid(cards) {

    cards.forEach(card => {

        const item = createCardGridItem(card);

        cardGrid.appendChild(item);

    });

}

// MARK: - Card Grid Item Creation

function createCardGridItem(card) {

    const item = document.createElement("article");

    item.className = "card-grid-item";

    initializeCardSelectionItem(item, card);

    const preview = createCardPreview(card);
    const favoriteButton = createCardFavoriteButton(card);

    preview.appendChild(favoriteButton);

    if (card.backImage) {

        const flipButton = createCardFlipButton(card, preview);

        preview.appendChild(flipButton);

    }

    const name = document.createElement("span");

    name.className = "card-grid-name";
    name.textContent = card.name;
    name.title = card.name;

    const number = document.createElement("span");

    number.className = "card-grid-number";
    number.textContent = card.number || "—";

    item.appendChild(preview);
    item.appendChild(name);
    item.appendChild(number);

    return item;

}

// MARK: - Card List Rendering

function renderCardList(cards) {

    cards.forEach(card => {

        const row = createCardListRow(card);

        cardListBody.appendChild(row);

    });

}

// MARK: - Card List Row Creation

function createCardListRow(card) {

    const row = document.createElement("tr");

    initializeCardSelectionItem(row, card);

    const nameCell = document.createElement("td");
    const numberCell = document.createElement("td");
    const rarityCell = document.createElement("td");

    const nameContainer = document.createElement("div");

    nameContainer.className = "card-list-name";

    const preview = createCardPreview(card);
    const favoriteButton = createCardFavoriteButton(card);

    const name = document.createElement("span");

    name.textContent = card.name;

    nameContainer.appendChild(preview);
    nameContainer.appendChild(name);
    nameContainer.appendChild(favoriteButton);

    nameCell.appendChild(nameContainer);

    numberCell.textContent = card.number || "—";
    rarityCell.textContent = card.rarity || "—";

    row.appendChild(nameCell);
    row.appendChild(numberCell);
    row.appendChild(rarityCell);

    return row;

}

// MARK: - Custom Dropdown Creation

function createCustomDropdown(select) {

    if (customDropdowns.has(select)) {
        return customDropdowns.get(select);
    }

    const originalLabel = select.labels.length > 0 ? select.labels[0] : null;

    const container = document.createElement("div");

    container.className = "custom-dropdown";

    const trigger = document.createElement("button");

    trigger.id = `${select.id}Trigger`;
    trigger.type = "button";
    trigger.className = "custom-dropdown-trigger";

    trigger.setAttribute("role", "combobox");
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-controls", floatingDropdownMenu.id);

    if (originalLabel !== null) {

        originalLabel.htmlFor = trigger.id;

        trigger.setAttribute("aria-label", originalLabel.textContent.trim());

    } else {

        trigger.setAttribute("aria-label", select.getAttribute("aria-label") || select.id);

    }

    const value = document.createElement("span");

    value.className = "custom-dropdown-value";

    trigger.appendChild(value);

    trigger.insertAdjacentHTML("beforeend", `
        <svg class="custom-dropdown-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6"/>
        </svg>
    `);

    select.parentNode.insertBefore(container, select);

    container.appendChild(select);
    container.appendChild(trigger);

    select.hidden = true;

    const dropdown = {
        select: select,
        container: container,
        trigger: trigger,
        value: value
    };

    customDropdowns.set(select, dropdown);

    trigger.addEventListener("click", () => {
        toggleFloatingDropdown(dropdown);
    });

    trigger.addEventListener("keydown", event => {
        handleDropdownKeyboard(event, dropdown);
    });

    select.addEventListener("change", () => {
        updateCustomDropdown(select);
    });

    updateCustomDropdown(select);

    return dropdown;

}

// MARK: - Custom Dropdown Update

function updateCustomDropdown(select) {

    const dropdown = customDropdowns.get(select);

    if (!dropdown) {
        return;
    }

    const selectedOption = select.options[select.selectedIndex];

    dropdown.value.textContent = selectedOption ? selectedOption.textContent : "Select...";
    dropdown.trigger.disabled = select.disabled;

    if (select.disabled && activeDropdown === dropdown) {

        closeFloatingDropdown();

    }

}

// MARK: - Custom Dropdown Update All

function updateAllCustomDropdowns() {

    customDropdowns.forEach(dropdown => {
        updateCustomDropdown(dropdown.select);
    });

}

// MARK: - Floating Dropdown Toggle

function toggleFloatingDropdown(dropdown) {

    if (activeDropdown === dropdown) {

        closeFloatingDropdown();

        return;

    }

    openFloatingDropdown(dropdown);

}

// MARK: - Floating Dropdown Open

function openFloatingDropdown(dropdown) {

    if (dropdown.select.disabled) {
        return;
    }

    closeFloatingDropdown();

    activeDropdown = dropdown;
    activeDropdownOptionIndex = -1;

    dropdown.trigger.classList.add("active");
    dropdown.trigger.setAttribute("aria-expanded", "true");

    floatingDropdownMenu.setAttribute("aria-label", dropdown.trigger.getAttribute("aria-label"));

    renderFloatingDropdownOptions(dropdown);

    floatingDropdownMenu.hidden = false;

    positionFloatingDropdown();

    if (activeDropdown === null) {
        return;
    }

    floatingDropdownMenu.scrollTop = 0;

    const selectedIndex = dropdown.select.selectedIndex;

    if (selectedIndex >= 0) {

        highlightFloatingDropdownOption(selectedIndex);

    }

}

// MARK: - Floating Dropdown Close

function closeFloatingDropdown(restoreFocus = false) {

    const dropdown = activeDropdown;

    if (dropdown !== null) {

        dropdown.trigger.classList.remove("active");
        dropdown.trigger.setAttribute("aria-expanded", "false");
        dropdown.trigger.removeAttribute("aria-activedescendant");

    }

    activeDropdown = null;
    activeDropdownOptionIndex = -1;

    floatingDropdownMenu.hidden = true;

    floatingDropdownMenu.replaceChildren();

    if (restoreFocus && dropdown !== null) {

        dropdown.trigger.focus({ preventScroll: true });

    }

}

// MARK: - Floating Dropdown Position

function positionFloatingDropdown() {

    if (activeDropdown === null) {
        return;
    }

    const trigger = activeDropdown.trigger;
    const bounds = trigger.getBoundingClientRect();

    const settings = getComputedStyle(document.documentElement);

    const offset = parseFloat(settings.getPropertyValue("--dropdown-offset"));
    const maximumHeight = parseFloat(settings.getPropertyValue("--dropdown-max-height"));
    const viewportMargin = parseFloat(settings.getPropertyValue("--dropdown-viewport-margin"));

    const top = bounds.bottom + offset;
    const availableHeight = window.innerHeight - top - viewportMargin;

    const filterScrollContainer = trigger.closest(".filter-content");
    const inspectorScrollContainer = trigger.closest(".inspector-content");
    const scrollContainer = filterScrollContainer || inspectorScrollContainer;

    if (scrollContainer !== null) {

        const scrollBounds = scrollContainer.getBoundingClientRect();

        if (bounds.top < scrollBounds.top || bounds.bottom > scrollBounds.bottom) {

            closeFloatingDropdown();

            return;

        }

    }

    if (availableHeight <= 0 || bounds.width <= 0) {

        closeFloatingDropdown();

        return;

    }

    const width = Math.min(bounds.width, window.innerWidth - viewportMargin * 2);
    const left = Math.max(viewportMargin, Math.min(bounds.left, window.innerWidth - width - viewportMargin));
    const height = Math.min(maximumHeight, availableHeight);

    floatingDropdownMenu.style.top = `${top}px`;
    floatingDropdownMenu.style.left = `${left}px`;
    floatingDropdownMenu.style.width = `${width}px`;
    floatingDropdownMenu.style.maxHeight = `${height}px`;

}

// MARK: - Floating Dropdown Option Rendering

function renderFloatingDropdownOptions(dropdown) {

    floatingDropdownMenu.replaceChildren();

    const options = Array.from(dropdown.select.options);

    options.forEach((option, index) => {

        const item = createFloatingDropdownOption(dropdown, option, index);

        floatingDropdownMenu.appendChild(item);

    });

}

// MARK: - Floating Dropdown Option Creation

function createFloatingDropdownOption(dropdown, option, index) {

    const item = document.createElement("button");

    item.id = `floatingDropdownOption${index}`;
    item.type = "button";
    item.className = "floating-dropdown-option";
    item.tabIndex = -1;
    item.disabled = option.disabled || option.parentElement.disabled === true;

    item.setAttribute("role", "option");
    item.setAttribute("aria-selected", String(option.selected));

    item.classList.toggle("selected", option.selected);

    const label = document.createElement("span");

    label.className = "floating-dropdown-option-label";
    label.textContent = option.textContent;

    item.appendChild(label);

    item.insertAdjacentHTML("beforeend", `
        <svg class="floating-dropdown-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m5 12 4 4L19 6"/>
        </svg>
    `);

    item.addEventListener("mousedown", event => {
        event.preventDefault();
    });

    item.addEventListener("click", () => {
        selectFloatingDropdownOption(dropdown, index);
    });

    return item;

}

// MARK: - Floating Dropdown Option Selection

function selectFloatingDropdownOption(dropdown, index) {

    const option = dropdown.select.options[index];

    if (!option || option.disabled || option.parentElement.disabled === true) {
        return;
    }

    const previousIndex = dropdown.select.selectedIndex;

    dropdown.select.selectedIndex = index;

    closeFloatingDropdown(true);

    updateCustomDropdown(dropdown.select);

    if (previousIndex !== index) {

        dropdown.select.dispatchEvent(new Event("change", {
            bubbles: true
        }));

    }

}

// MARK: - Floating Dropdown Option Highlight

function highlightFloatingDropdownOption(index) {

    const options = Array.from(floatingDropdownMenu.children);
    const option = options[index];

    if (!option || option.disabled || activeDropdown === null) {
        return;
    }

    options.forEach(item => {
        item.classList.remove("highlighted");
    });

    activeDropdownOptionIndex = index;

    option.classList.add("highlighted");

    activeDropdown.trigger.setAttribute("aria-activedescendant", option.id);

    const menuBounds = floatingDropdownMenu.getBoundingClientRect();
    const optionBounds = option.getBoundingClientRect();

    if (optionBounds.bottom > menuBounds.bottom) {

        floatingDropdownMenu.scrollTop += optionBounds.bottom - menuBounds.bottom;

    }

    if (optionBounds.top < menuBounds.top) {

        floatingDropdownMenu.scrollTop -= menuBounds.top - optionBounds.top;

    }

}

// MARK: - Floating Dropdown Keyboard Navigation

function moveFloatingDropdownHighlight(direction) {

    const options = Array.from(floatingDropdownMenu.children);

    let index = activeDropdownOptionIndex;

    if (index === -1 && direction === -1) {

        index = options.length;

    }

    index += direction;

    while (index >= 0 && index < options.length) {

        if (!options[index].disabled) {

            highlightFloatingDropdownOption(index);

            return;

        }

        index += direction;

    }

}

// MARK: - Floating Dropdown Keyboard Handling

function handleDropdownKeyboard(event, dropdown) {

    const isOpen = activeDropdown === dropdown;

    if (event.key === "Escape" && isOpen) {

        event.preventDefault();
        event.stopPropagation();

        closeFloatingDropdown(true);

        return;

    }

    if (event.key === "Tab" && isOpen) {

        closeFloatingDropdown();

        return;

    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {

        event.preventDefault();

        if (!isOpen) {

            openFloatingDropdown(dropdown);

            return;

        }

        const direction = event.key === "ArrowDown" ? 1 : -1;

        moveFloatingDropdownHighlight(direction);

        return;

    }

    if (event.key === "Home" && isOpen) {

        event.preventDefault();

        activeDropdownOptionIndex = -1;

        moveFloatingDropdownHighlight(1);

        return;

    }

    if (event.key === "End" && isOpen) {

        event.preventDefault();

        activeDropdownOptionIndex = floatingDropdownMenu.children.length;

        moveFloatingDropdownHighlight(-1);

        return;

    }

    if ((event.key === "Enter" || event.key === " ") && isOpen) {

        event.preventDefault();

        if (activeDropdownOptionIndex >= 0) {

            selectFloatingDropdownOption(dropdown, activeDropdownOptionIndex);

        }

    }

}

// MARK: - Custom Dropdown Initialization

function initializeCustomDropdowns() {

    document.body.appendChild(floatingDropdownMenu);

    const selects = document.querySelectorAll("select");

    selects.forEach(select => {
        createCustomDropdown(select);
    });

}

// MARK: - Filter Popover Open

function openFilterPopover() {

    if (filterButton.disabled) {
        return;
    }

    closeFloatingDropdown();

    updateFilterOptions(getLibraryEntries());
    updateFilterIndicator();

    filterPopover.hidden = false;

    filterButton.classList.add("active");
    filterButton.setAttribute("aria-expanded", "true");

}

// MARK: - Filter Popover Close

function closeFilterPopover() {

    if (activeDropdown !== null && filterPopover.contains(activeDropdown.trigger)) {

        closeFloatingDropdown();

    }

    filterPopover.hidden = true;

    filterButton.classList.remove("active");
    filterButton.setAttribute("aria-expanded", "false");

}

// MARK: - Filter Popover Toggle

function toggleFilterPopover() {

    if (filterPopover.hidden) {

        openFilterPopover();

    } else {

        closeFilterPopover();

    }

}

// MARK: - Filter Option Creation

function createFilterOption(value, label) {

    const option = document.createElement("option");

    option.value = value;
    option.textContent = label;

    return option;

}

// MARK: - Filter Select Options

function updateFilterSelect(select, defaultLabel, options) {

    const previousValue = select.value;

    select.replaceChildren();

    select.appendChild(createFilterOption("", defaultLabel));

    options.forEach(option => {

        const item = createFilterOption(option.value, option.label);

        select.appendChild(item);

    });

    const exists = options.some(option => {
        return option.value === previousValue;
    });

    select.value = exists ? previousValue : "";

}

// MARK: - Filter Unique Values

function getUniqueCardValues(entries, property) {

    const values = entries.map(entry => {
        return String(entry.card[property] ?? "").trim();
    });

    const uniqueValues = [...new Set(values.filter(value => {
        return value !== "";
    }))];

    uniqueValues.sort((first, second) => {

        return first.localeCompare(second, undefined, {
            numeric: true,
            sensitivity: "base"
        });

    });

    return uniqueValues;

}

// MARK: - Filter Value Options

function createValueOptions(values) {

    return values.map(value => ({
        value: value,
        label: value
    }));

}

// MARK: - Collection Options

function getCollectionOptions() {

    return collections.map(collection => ({
        value: String(collection.id),
        label: collection.name
    }));

}

// MARK: - Collection Filter Options

function updateCollectionFilterOptions() {

    const options = getCollectionOptions();

    updateFilterSelect(filterCollection, "All Collections", options);

    filterCollection.disabled = activeCollection !== null;

    if (activeCollection !== null) {

        filterCollection.value = String(activeCollection.id);

    }

}

// MARK: - Card Grading Company

function getCardGradingCompany(card) {

    const company = String(card.gradingCompany ?? "").trim();

    if (company.toLowerCase() === "ungraded") {
        return "";
    }

    return company;

}

// MARK: - Grading Filter Options

function updateGradingFilterOptions(entries) {

    const companies = entries.map(entry => {
        return getCardGradingCompany(entry.card);
    });

    const uniqueCompanies = [...new Set(companies.filter(company => {
        return company !== "";
    }))];

    uniqueCompanies.sort((first, second) => {
        return first.localeCompare(second);
    });

    const options = [
        {
            value: "graded",
            label: "Graded"
        },
        {
            value: "ungraded",
            label: "Ungraded"
        }
    ];

    uniqueCompanies.forEach(company => {

        options.push({
            value: `company:${company}`,
            label: company
        });

    });

    updateFilterSelect(filterGrading, "All Cards", options);

}

// MARK: - Filter Options Update

function updateFilterOptions(entries) {

    updateCollectionFilterOptions();

    const sets = getUniqueCardValues(entries, "set");
    const languages = getUniqueCardValues(entries, "language");
    const rarities = getUniqueCardValues(entries, "rarity");
    const conditions = getUniqueCardValues(entries, "condition");

    updateFilterSelect(filterSet, "All Sets", createValueOptions(sets));
    updateFilterSelect(filterLanguage, "All Languages", createValueOptions(languages));
    updateFilterSelect(filterRarity, "All Rarities", createValueOptions(rarities));
    updateFilterSelect(filterCondition, "All Conditions", createValueOptions(conditions));

    updateGradingFilterOptions(entries);
    updateAllCustomDropdowns();

}

// MARK: - Filter Value Matching

function matchesFilterValue(cardValue, filterValue) {

    if (filterValue === "") {
        return true;
    }

    return String(cardValue ?? "").trim() === filterValue;

}

// MARK: - Collection Filter Matching

function matchesCollectionFilter(collection) {

    if (filterCollection.disabled) {
        return true;
    }

    return matchesFilterValue(collection.id, filterCollection.value);

}

// MARK: - Grading Filter Matching

function matchesGradingFilter(card) {

    const filterValue = filterGrading.value;

    if (filterValue === "") {
        return true;
    }

    const company = getCardGradingCompany(card);

    if (filterValue === "graded") {
        return company !== "";
    }

    if (filterValue === "ungraded") {
        return company === "";
    }

    return filterValue === `company:${company}`;

}

// MARK: - Card Filter Application

function applyCardFilters(entries) {

    return entries.filter(entry => {

        const card = entry.card;

        const collectionMatches = matchesCollectionFilter(entry.collection);
        const setMatches = matchesFilterValue(card.set, filterSet.value);
        const languageMatches = matchesFilterValue(card.language, filterLanguage.value);
        const rarityMatches = matchesFilterValue(card.rarity, filterRarity.value);
        const conditionMatches = matchesFilterValue(card.condition, filterCondition.value);
        const gradingMatches = matchesGradingFilter(card);

        return collectionMatches &&
               setMatches &&
               languageMatches &&
               rarityMatches &&
               conditionMatches &&
               gradingMatches;

    });

}

// MARK: - Active Filter Detection

function hasActiveFilters() {

    return filterFields.some(field => {
        return !field.disabled && field.value !== "";
    });

}

// MARK: - Filter Indicator Update

function updateFilterIndicator() {

    filterIndicator.hidden = !hasActiveFilters();

}

// MARK: - Filter Selection Clear

function clearFilterSelections() {

    filterFields.forEach(field => {

        field.value = "";

    });

    updateAllCustomDropdowns();

}

// MARK: - Filter Reset

function resetFilters() {

    closeFloatingDropdown();

    clearFilterSelections();

    sortBy.value = "name";
    activeSortDirection = "asc";

    updateAllCustomDropdowns();
    updateSortDirectionControls();
    updateLibraryView();

}

// MARK: - Sort Direction

function setSortDirection(direction) {

    activeSortDirection = direction;

    updateSortDirectionControls();
    updateLibraryView();

}

// MARK: - Sort Direction Controls

function updateSortDirectionControls() {

    const ascendingActive = activeSortDirection === "asc";
    const descendingActive = activeSortDirection === "desc";

    sortAscendingButton.classList.toggle("active", ascendingActive);
    sortDescendingButton.classList.toggle("active", descendingActive);

    sortAscendingButton.setAttribute("aria-pressed", String(ascendingActive));
    sortDescendingButton.setAttribute("aria-pressed", String(descendingActive));

}

// MARK: - Sort Value - Numeric

function getNumericSortValue(value) {

    if (value === null || value === undefined || value === "") {
        return null;
    }

    const number = Number(value);

    return Number.isFinite(number) ? number : null;

}

// MARK: - Sort Value - Date

function getDateSortValue(value) {

    if (value === null || value === undefined || value === "") {
        return null;
    }

    const timestamp = typeof value === "number" ? value : Date.parse(value);

    return Number.isFinite(timestamp) ? timestamp : null;

}

// MARK: - Sort Value

function getCardSortValue(card, property) {

    if (property === "currentValue") {
        return getNumericSortValue(card.currentValue);
    }

    if (property === "purchasePrice") {
        return getNumericSortValue(card.purchasePrice);
    }

    if (property === "createdAt") {
        return getDateSortValue(card.createdAt);
    }

    const value = String(card[property] ?? "").trim();

    return value === "" ? null : value;

}

// MARK: - Sort Value Comparison

function compareCardSortValues(first, second) {

    if (first === null && second === null) {
        return 0;
    }

    if (first === null) {
        return 1;
    }

    if (second === null) {
        return -1;
    }

    const direction = activeSortDirection === "asc" ? 1 : -1;

    if (typeof first === "number" && typeof second === "number") {

        return (first - second) * direction;

    }

    const comparison = String(first).localeCompare(String(second), undefined, {
        numeric: true,
        sensitivity: "base"
    });

    return comparison * direction;

}

// MARK: - Card Sorting

function sortCards(cards) {

    const property = sortBy.value;

    return [...cards].sort((first, second) => {

        const firstValue = getCardSortValue(first, property);
        const secondValue = getCardSortValue(second, property);

        return compareCardSortValues(firstValue, secondValue);

    });

}

// MARK: - Delete Collection Button State

function updateDeleteCollectionButton() {

    const editingActive = !cardInspector.hidden && cardInspectorMode === "edit";

    deleteCollectionButton.disabled = activeCollection === null || editingActive;

}

// MARK: - Collection Actions

function updateCollectionActions() {

    updateDeleteCollectionButton();
    updateInspectorCollections();

}

// MARK: - Collection Form Open

function openCollectionForm() {

    collectionForm.hidden = false;
    collectionNameInput.value = "";
    collectionNameInput.setCustomValidity("");
    collectionNameInput.focus();

}

// MARK: - Collection Form Close

function closeCollectionForm() {

    collectionForm.hidden = true;
    collectionNameInput.value = "";
    collectionNameInput.setCustomValidity("");

}

// MARK: - Collection Creation

function createCollection(name) {

    const collection = {
        id: nextCollectionId++,
        name: name,
        targetCards: null,
        cards: []
    };

    collections.push(collection);

    const item = createCollectionSidebarItem(collection);

    persistLibraryChanges({ updatedCollections: [collection] });

    closeCollectionForm();

    selectSidebarItem(item, collection);

}

// MARK: - Collection Sidebar Item Creation

function createCollectionSidebarItem(collection) {

    const row = document.createElement("div");

    row.className = "collection-row";

    const item = document.createElement("button");

    item.type = "button";
    item.className = "sidebar-item";
    item.textContent = collection.name;
    item.dataset.collectionId = collection.id;

    item.addEventListener("click", () => {
        selectSidebarItem(item, collection);
    });

    const renameButton = createCollectionRenameButton(collection, item, row);

    row.appendChild(item);
    row.appendChild(renameButton);
    collectionList.appendChild(row);

    return item;

}

// MARK: - Collection Rename Button

function createCollectionRenameButton(collection, item, row) {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "collection-rename-button";
    button.title = "Rename collection";
    button.setAttribute("aria-label", `Rename ${collection.name}`);

    button.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 20h9"/>
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>
        </svg>
    `;

    button.addEventListener("click", () => {
        openCollectionRename(collection, item, row, button);
    });

    return button;

}

// MARK: - Collection Rename Open

function openCollectionRename(collection, item, row, renameButton) {

    selectSidebarItem(item, collection);

    const input = document.createElement("input");

    input.type = "text";
    input.className = "collection-rename-input";
    input.value = collection.name;
    input.maxLength = 50;
    input.autocomplete = "off";
    input.setAttribute("aria-label", "Rename collection");

    input.addEventListener("input", () => {
        input.setCustomValidity("");
    });

    input.addEventListener("keydown", event => {

        if (event.key === "Enter") {

            event.preventDefault();

            if (event.isComposing) {
                return;
            }

            finishCollectionRename(collection, item, renameButton, input, true, true);

        }

        if (event.key === "Escape") {

            event.preventDefault();
            event.stopPropagation();

            finishCollectionRename(collection, item, renameButton, input, false, true);

        }

    });

    input.addEventListener("blur", () => {
        finishCollectionRename(collection, item, renameButton, input, true, false);
    });

    item.hidden = true;
    renameButton.hidden = true;

    row.appendChild(input);

    input.focus();
    input.select();

}

// MARK: - Collection Rename Validation

function validateCollectionRename(collection, name) {

    if (name.length === 0) {
        return "Enter a collection name.";
    }

    const exists = collections.some(item => {
        return item.id !== collection.id && item.name.toLowerCase() === name.toLowerCase();
    });

    if (exists) {
        return "This collection already exists.";
    }

    return "";

}

// MARK: - Collection Rename Finish

function finishCollectionRename(collection, item, renameButton, input, save, focusItem) {

    if (!input.isConnected || input.dataset.finishing === "true") {
        return;
    }

    if (save) {

        const name = input.value.trim();
        const error = validateCollectionRename(collection, name);

        if (error !== "" && focusItem) {

            input.setCustomValidity(error);
            input.reportValidity();

            return;

        }

        if (error === "") {

            collection.name = name;
            item.textContent = name;

            persistLibraryChanges({ updatedCollections: [collection] });

            renameButton.setAttribute("aria-label", `Rename ${name}`);

            if (activeCollection === collection) {

                activeView = name;

                updateLibraryView();

            }

            updateInspectorCollections();

        }

    }

    input.dataset.finishing = "true";

    input.remove();

    item.hidden = false;
    renameButton.hidden = false;

    if (focusItem) {

        item.focus();

    }

}

// MARK: - Delete Collection Dialog Open

function openDeleteCollectionDialog() {

    if (confirmationDialog.open || deleteCollectionButton.disabled) {
        return;
    }

    if (activeCollection === null) {
        return;
    }

    const collection = activeCollection;
    const count = collection.cards.length;
    const label = count === 1 ? "card" : "cards";

    pendingDeleteCollectionId = collection.id;

    confirmationDialogIcon.innerHTML = deleteCardButton.innerHTML;
    confirmationDialogTitle.textContent = "Delete Collection?";
    confirmationDialogName.textContent = collection.name;

    confirmationDialogDescription.replaceChildren();
    confirmationDialogDescription.append("Are you sure you want to delete ");
    confirmationDialogDescription.appendChild(confirmationDialogName);
    confirmationDialogDescription.append(` and all its ${count} ${label}? This action cannot be undone.`);

    confirmationActionButton.textContent = "Delete Collection";

    openConfirmationDialog("deleteCollection");

}

// MARK: - Collection Deletion

function deleteCollection() {

    if (activeCollection === null || deleteCollectionButton.disabled) {
        return;
    }

    const index = collections.findIndex(collection => {
        return collection.id === activeCollection.id;
    });

    if (index === -1) {
        return;
    }

    const item = collectionList.querySelector(`[data-collection-id="${activeCollection.id}"]`);

    clearCardSelection();

    const deletedCollection = collections[index];

    collections.splice(index, 1);

    persistLibraryChanges({
        deletedCollectionIds: [deletedCollection.id],
        deletedCardIds: deletedCollection.cards.map(card => card.id)
    });

    if (item !== null) {

        item.closest(".collection-row").remove();

    }

    if (collections.length === 0) {

        selectSidebarItem(sidebarItems[0]);

        return;

    }

    const nextIndex = Math.min(index, collections.length - 1);
    const nextCollection = collections[nextIndex];
    const nextItem = collectionList.querySelector(`[data-collection-id="${nextCollection.id}"]`);

    if (nextItem !== null) {

        selectSidebarItem(nextItem, nextCollection);

    }

}

// MARK: - Card Inspector Mode

function setCardInspectorMode(mode, cardId = null) {

    cardInspectorMode = mode;
    editingCardId = mode === "edit" ? cardId : null;

    updateCardInspectorModeControls();

}

// MARK: - Card Inspector Mode Controls

function updateCardInspectorModeControls() {

    const editing = cardInspectorMode === "edit";

    inspectorTitle.textContent = editing ? "Edit Card" : "Add Card";

    updateSaveCardButton();

}

// MARK: - Card Inspector Open

function openCardInspector() {

    if (!cardInspector.hidden) {
        return;
    }

    closeFilterPopover();
    closeFloatingDropdown();

    clearCardSelection();

    setCardInspectorMode("add");

    resetCardInspector();

    showCardInspector();

}

// MARK: - Edit Card Inspector Open

function openEditCardInspector(cardId = getSingleSelectedCardId()) {

    const entry = getCardEntryById(cardId);

    if (entry === null) {
        return;
    }

    if (!cardInspector.hidden) {

        if (cardInspectorMode === "edit") {

            requestEditCardSwitch(cardId);

        }

        return;

    }

    closeFilterPopover();
    closeFloatingDropdown();

    selectCard(cardId);

    setCardInspectorMode("edit", cardId);

    resetCardInspector();
    loadCardInspectorData(entry);

    showCardInspector();

}

// MARK: - Unsaved Card Changes

function hasUnsavedCardChanges() {

    if (cardInspector.hidden || cardInspectorMode !== "edit") {
        return false;
    }

    const entry = getCardEntryById(editingCardId);

    if (entry === null) {
        return false;
    }

    if (cardCollectionInput.value !== String(entry.collection.id)) {
        return true;
    }

    if (isCardImageLoading()) {
        return true;
    }

    if (cardImageDrafts.front.error !== "" || cardImageDrafts.back.error !== "") {
        return true;
    }

    if (!isValidCardPrice(cardPurchasePriceInput) || !isValidCardPrice(cardCurrentValueInput)) {
        return true;
    }

    const draft = createCardData(entry.card);

    return Object.keys(draft).some(property => {

        if (property === "updatedAt") {
            return false;
        }

        return draft[property] !== entry.card[property];

    });

}

// MARK: - Edit Card Switch Request

function requestEditCardSwitch(cardId) {

    if (cardInspector.hidden || cardInspectorMode !== "edit") {
        return;
    }

    if (confirmationDialog.open) {
        return;
    }

    if (editingCardId === cardId) {

        selectedCardIds.clear();
        selectedCardIds.add(cardId);

        updateCardSelectionControls();

        return;

    }

    const entry = getCardEntryById(cardId);

    if (entry === null) {
        return;
    }

    if (hasUnsavedCardChanges()) {

        openDiscardChangesDialog(cardId);

        return;

    }

    switchEditedCard(cardId);

}

// MARK: - Edit Card Switch

function switchEditedCard(cardId) {

    const entry = getCardEntryById(cardId);

    if (entry === null) {
        return;
    }

    closeFilterPopover();
    closeFloatingDropdown();

    setCardInspectorMode("edit", cardId);

    selectedCardIds.clear();
    selectedCardIds.add(cardId);

    resetCardInspector();
    loadCardInspectorData(entry);

    cardForm.scrollTop = 0;

    updateCardSelectionControls();
    updateCardInspectorModeControls();

}

// MARK: - Card Inspector Show

function showCardInspector() {

    cardInspector.hidden = false;

    const editing = cardInspectorMode === "edit";

    addCardButton.setAttribute("aria-expanded", String(!editing));
    editCardButton.setAttribute("aria-expanded", String(editing));

    cardForm.scrollTop = 0;

    updateCardInspectorModeControls();
    updateCardActionButtons();
    updateDeleteCollectionButton();

    closeInspectorButton.focus({ preventScroll: true });

}

// MARK: - Card Inspector Close

function closeCardInspector() {

    const wasEditing = cardInspectorMode === "edit";

    if (activeDropdown !== null && cardInspector.contains(activeDropdown.trigger)) {

        closeFloatingDropdown();

    }

    cardInspector.hidden = true;

    setCardInspectorMode("add");

    resetCardImageDrafts();
    clearCardValidationMessage();
    updateSaveCardButton();

    addCardButton.setAttribute("aria-expanded", "false");
    editCardButton.setAttribute("aria-expanded", "false");

    updateCardActionButtons();
    updateDeleteCollectionButton();

    const focusTarget = wasEditing && !editCardButton.disabled ? editCardButton : addCardButton;

    focusTarget.focus({ preventScroll: true });

}

// MARK: - Card Inspector Reset

function resetCardInspector() {

    cardForm.reset();

    updateInspectorCollections();

    cardCollectionInput.value = activeCollection !== null ? String(activeCollection.id) : "";

    resetCardImageDrafts();
    setCardImageSide("front");

    clearCardValidationMessage();
    updateCardGradingControls();
    updateAllCustomDropdowns();
    updateSaveCardButton();

}

// MARK: - Card Inspector Data Loading

function loadCardInspectorData(entry) {

    const card = entry.card;
    const collection = entry.collection;

    // Card Information

    cardNameInput.value = card.name ?? "";
    cardNumberInput.value = card.number ?? "";
    cardSetInput.value = card.set ?? "";

    cardCollectionInput.value = String(collection.id);

    cardLanguageInput.value = card.language ?? "";
    cardRarityInput.value = card.rarity ?? "";
    cardConditionInput.value = card.condition ?? "";

    // Card Value

    cardPurchasePriceInput.value = card.purchasePrice ?? "";
    cardCurrentValueInput.value = card.currentValue ?? "";

    // Card Grading

    cardGradingCompanyInput.value = card.gradingCompany ?? "";
    cardGradeInput.value = card.grade ?? "";

    // Card Notes

    cardNotesInput.value = card.notes ?? "";

    // Card Images

    loadCardInspectorImages(card);

    updateCardGradingControls();
    updateAllCustomDropdowns();
    updateCardImageControls();
    updateSaveCardButton();

}

// MARK: - Card Inspector Image Loading

function loadCardInspectorImages(card) {

    cardImageDrafts = {
        front: {
            ...createCardImageDraft(),
            data: card.frontImage ?? "",
            fileName: card.frontImageName ?? ""
        },
        back: {
            ...createCardImageDraft(),
            data: card.backImage ?? "",
            fileName: card.backImageName ?? ""
        }
    };

    pendingImageSide = "front";

    cardImageFileInput.value = "";

    setCardImageSide("front");

}

// MARK: - Inspector Collection Options

function updateInspectorCollections() {

    const options = getCollectionOptions();

    updateFilterSelect(cardCollectionInput, "Select collection", options);

    updateCustomDropdown(cardCollectionInput);

}

// MARK: - Card Image Side

function setCardImageSide(side) {

    if (side !== "front" && side !== "back") {
        return;
    }

    activeCardImageSide = side;

    cardImageUpload.classList.remove("drag-active");

    updateCardImageControls();

}

// MARK: - Card Image Controls

function updateCardImageControls() {

    const frontActive = activeCardImageSide === "front";
    const backActive = activeCardImageSide === "back";

    frontImageButton.classList.toggle("active", frontActive);
    backImageButton.classList.toggle("active", backActive);

    frontImageButton.setAttribute("aria-pressed", String(frontActive));
    backImageButton.setAttribute("aria-pressed", String(backActive));

    imageUploadTitle.textContent = frontActive ? "Front Image" : "Back Image";

    updateCardImagePreview();

}

// MARK: - Card Image Draft Creation

function createCardImageDraft() {

    return {
        data: "",
        fileName: "",
        loading: false,
        error: "",
        revision: 0
    };

}

// MARK: - Card Image Draft Reset

function resetCardImageDrafts() {

    cardImageDrafts = {
        front: createCardImageDraft(),
        back: createCardImageDraft()
    };

    pendingImageSide = "front";

    cardImageFileInput.value = "";

    cardImageUpload.classList.remove("drag-active");

    updateCardImagePreview();
    updateSaveCardButton();

}

// MARK: - Card Image Input Initialization

function initializeCardImageInput() {

    cardImageFileInput.id = "cardImageFileInput";
    cardImageFileInput.type = "file";
    cardImageFileInput.accept = "image/*";
    cardImageFileInput.hidden = true;

    cardImageUpload.tabIndex = 0;
    cardImageUpload.setAttribute("role", "button");

    inspectorCardImage.className = "inspector-card-image";
    inspectorCardImage.draggable = false;
    inspectorCardImage.hidden = true;

    cardImageUpload.appendChild(inspectorCardImage);

    cardImageUpload.after(cardImageFileInput);

}

// MARK: - Card Image Actions Initialization

function initializeCardImageActions() {

    cardImageActions.className = "card-image-actions";
    cardImageActions.hidden = true;

    replaceCardImageButton.type = "button";
    replaceCardImageButton.className = "card-image-replace-button";
    replaceCardImageButton.textContent = "Replace Image";

    removeCardImageButton.type = "button";
    removeCardImageButton.className = "card-image-remove-button";
    removeCardImageButton.textContent = "Remove Image";

    cardImageActions.appendChild(replaceCardImageButton);
    cardImageActions.appendChild(removeCardImageButton);

    cardImageFileInput.after(cardImageActions);

}

// MARK: - Card Image Status Initialization

function initializeCardImageStatus() {

    cardImageStatus.className = "card-image-status";
    cardImageStatus.hidden = true;

    cardImageStatus.setAttribute("role", "status");

    cardImageActions.after(cardImageStatus);

}

// MARK: - Card Image Preview Update

function updateCardImagePreview() {

    const draft = cardImageDrafts[activeCardImageSide];
    const hasImage = draft.data !== "";

    const sideName = activeCardImageSide === "front" ? "front" : "back";

    cardImageUpload.classList.toggle("has-image", hasImage);

    imageUploadIcon.toggleAttribute("hidden", hasImage);

    imageUploadTitle.hidden = hasImage;
    imageUploadDescription.hidden = hasImage;

    inspectorCardImage.hidden = !hasImage;

    if (hasImage) {

        if (inspectorCardImage.getAttribute("src") !== draft.data) {

            inspectorCardImage.src = draft.data;

        }

        inspectorCardImage.alt = `Card ${sideName} image`;

    } else {

        inspectorCardImage.removeAttribute("src");
        inspectorCardImage.alt = "";

    }

    const action = hasImage ? "Replace" : "Upload";

    cardImageUpload.title = `${action} ${sideName} image`;
    cardImageUpload.setAttribute("aria-label", `${action} ${sideName} image`);
    cardImageUpload.setAttribute("aria-busy", String(draft.loading));

    cardImageActions.hidden = !hasImage && !draft.loading && draft.error === "";

    updateCardImageStatus(draft);

}

// MARK: - Card Image Status Update

function updateCardImageStatus(draft) {

    let message = "";

    if (draft.loading) {

        message = "Loading image...";

    } else if (draft.error !== "") {

        message = draft.error;

    } else if (draft.fileName !== "") {

        message = draft.fileName;

    }

    cardImageStatus.textContent = message;
    cardImageStatus.hidden = message === "";

    cardImageStatus.classList.toggle("error", draft.error !== "" && !draft.loading);

}

// MARK: - Card Image Side Refresh

function refreshCardImageSide(side) {

    if (activeCardImageSide === side) {

        updateCardImagePreview();

    }

    updateSaveCardButton();

}

// MARK: - Card Image Browser

function openCardImageBrowser() {

    if (cardInspector.hidden) {
        return;
    }

    closeFloatingDropdown();

    pendingImageSide = activeCardImageSide;

    cardImageFileInput.value = "";

    cardImageFileInput.click();

}

// MARK: - Card Image File Reading

function readCardImageFile(file) {

    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.addEventListener("load", () => {

            if (typeof reader.result !== "string") {

                reject(new Error("Unable to read image."));

                return;

            }

            resolve(reader.result);

        });

        reader.addEventListener("error", () => {
            reject(new Error("Unable to read image."));
        });

        reader.addEventListener("abort", () => {
            reject(new Error("Image loading was cancelled."));
        });

        reader.readAsDataURL(file);

    });

}

// MARK: - Card Image Decode Validation

function validateCardImageData(data) {

    return new Promise((resolve, reject) => {

        const image = new Image();

        image.onload = () => {

            if (image.naturalWidth === 0 || image.naturalHeight === 0) {

                reject(new Error("Invalid image."));

                return;

            }

            resolve();

        };

        image.onerror = () => {
            reject(new Error("Unsupported or damaged image."));
        };

        image.src = data;

    });

}

// MARK: - Card Image Request Validation

function isCurrentCardImageRequest(side, draft, revision) {

    return cardImageDrafts[side] === draft && draft.revision === revision;

}

// MARK: - Card Image Import

async function loadCardImage(file, side) {

    if (!file || cardInspector.hidden) {
        return;
    }

    if (side !== "front" && side !== "back") {
        return;
    }

    clearCardValidationMessage();

    const draft = cardImageDrafts[side];

    draft.revision += 1;

    const revision = draft.revision;

    draft.error = "";
    draft.loading = false;

    if (file.type !== "" && !file.type.startsWith("image/")) {

        draft.error = "Please select a valid image file.";

        refreshCardImageSide(side);

        return;

    }

    draft.loading = true;

    refreshCardImageSide(side);

    try {

        const data = await readCardImageFile(file);

        if (!isCurrentCardImageRequest(side, draft, revision)) {
            return;
        }

        await validateCardImageData(data);

        if (!isCurrentCardImageRequest(side, draft, revision)) {
            return;
        }

        draft.data = data;
        draft.fileName = file.name;
        draft.error = "";

    } catch (error) {

        if (!isCurrentCardImageRequest(side, draft, revision)) {
            return;
        }

        draft.error = "Unable to open this image. Try another image file.";

    } finally {

        if (isCurrentCardImageRequest(side, draft, revision)) {

            draft.loading = false;

            refreshCardImageSide(side);

        }

    }

}

// MARK: - Card Image Removal

function removeCardImage() {

    cardImageDrafts[activeCardImageSide] = createCardImageDraft();

    cardImageFileInput.value = "";

    clearCardValidationMessage();

    updateCardImagePreview();
    updateSaveCardButton();

    cardImageUpload.focus({ preventScroll: true });

}

// MARK: - Card Image Drop Validation

function containsDraggedFiles(event) {

    if (!event.dataTransfer) {
        return false;
    }

    return Array.from(event.dataTransfer.types).includes("Files");

}

// MARK: - Card Image Drop

function handleCardImageDrop(event) {

    event.preventDefault();
    event.stopPropagation();

    cardImageUpload.classList.remove("drag-active");

    if (!event.dataTransfer) {
        return;
    }

    const files = event.dataTransfer.files;

    if (files.length === 0) {
        return;
    }

    if (files.length !== 1) {

        const draft = cardImageDrafts[activeCardImageSide];

        draft.revision += 1;
        draft.loading = false;
        draft.error = "Please drop one image at a time.";

        updateCardImagePreview();
        updateSaveCardButton();

        return;

    }

    loadCardImage(files[0], activeCardImageSide);

}

// MARK: - Card Image Initialization

function initializeCardImageManagement() {

    initializeCardImageInput();
    initializeCardImageActions();
    initializeCardImageStatus();

}

// MARK: - Card Grading Controls

function updateCardGradingControls() {

    const graded = cardGradingCompanyInput.value !== "";

    cardGradeInput.disabled = !graded;

    if (!graded) {

        cardGradeInput.value = "";

    }

}

// MARK: - Card Validation Initialization

function initializeCardValidation() {

    cardValidationMessage.id = "cardValidationMessage";
    cardValidationMessage.className = "card-image-status error";
    cardValidationMessage.hidden = true;

    cardValidationMessage.setAttribute("role", "alert");

    const footer = cardInspector.querySelector(".inspector-footer");

    footer.before(cardValidationMessage);

    cardNameInput.required = true;

    cardNameInput.setAttribute("aria-describedby", cardValidationMessage.id);

    const collectionDropdown = customDropdowns.get(cardCollectionInput);

    if (collectionDropdown) {

        collectionDropdown.trigger.setAttribute("aria-required", "true");
        collectionDropdown.trigger.setAttribute("aria-describedby", cardValidationMessage.id);

    }

    saveCardButton.removeAttribute("title");

    cardForm.noValidate = true;

}

// MARK: - Card Validation Message

function showCardValidationMessage(message, element = null) {

    cardValidationMessage.textContent = message;
    cardValidationMessage.hidden = false;

    if (element !== null) {

        element.setAttribute("aria-invalid", "true");

        element.focus();

    }

}

// MARK: - Card Validation Clear

function clearCardValidationMessage() {

    cardValidationMessage.textContent = "";
    cardValidationMessage.hidden = true;

    const invalidElements = cardForm.querySelectorAll("[aria-invalid]");

    invalidElements.forEach(element => {
        element.removeAttribute("aria-invalid");
    });

}

// MARK: - Card Collection Lookup

function getSelectedCardCollection() {

    const collectionId = cardCollectionInput.value;

    if (collectionId === "") {
        return null;
    }

    const collection = collections.find(item => {
        return String(item.id) === collectionId;
    });

    return collection || null;

}

// MARK: - Card Image Loading Detection

function isCardImageLoading() {

    return cardImageDrafts.front.loading || cardImageDrafts.back.loading;

}

// MARK: - Save Card Button State

function updateSaveCardButton() {

    const imageLoading = isCardImageLoading();
    const editing = cardInspectorMode === "edit";

    const defaultTitle = editing ? "Save Changes" : "Save Card";

    saveCardButton.disabled = cardInspector.hidden || imageLoading;

    saveCardButton.textContent = imageLoading ? "Loading..." : defaultTitle;

}

// MARK: - Card Price Validation

function isValidCardPrice(input) {

    if (!input.validity.valid) {
        return false;
    }

    if (input.value.trim() === "") {
        return true;
    }

    const value = input.valueAsNumber;

    return Number.isFinite(value) && value >= 0;

}

// MARK: - Card Price Reading

function getCardPrice(input) {

    if (input.value.trim() === "") {
        return null;
    }

    const value = input.valueAsNumber;

    return Number.isFinite(value) ? value : null;

}

// MARK: - Card Form Validation

function validateCardForm() {

    clearCardValidationMessage();

    if (cardNameInput.value.trim() === "") {

        showCardValidationMessage("Please enter a card name.", cardNameInput);

        return false;

    }

    if (collections.length === 0) {

        showCardValidationMessage("Create a collection before adding a card.");

        return false;

    }

    if (getSelectedCardCollection() === null) {

        const dropdown = customDropdowns.get(cardCollectionInput);

        showCardValidationMessage("Please select a collection.", dropdown ? dropdown.trigger : null);

        return false;

    }

    if (!isValidCardPrice(cardPurchasePriceInput)) {

        showCardValidationMessage("Please enter a valid purchase price.", cardPurchasePriceInput);

        return false;

    }

    if (!isValidCardPrice(cardCurrentValueInput)) {

        showCardValidationMessage("Please enter a valid current value.", cardCurrentValueInput);

        return false;

    }

    if (isCardImageLoading()) {

        showCardValidationMessage("Please wait until the image has loaded.");

        return false;

    }

    if (cardImageDrafts.front.error !== "") {

        setCardImageSide("front");

        showCardValidationMessage("Replace or remove the invalid front image.", cardImageUpload);

        return false;

    }

    if (cardImageDrafts.back.error !== "") {

        setCardImageSide("back");

        showCardValidationMessage("Replace or remove the invalid back image.", cardImageUpload);

        return false;

    }

    if (cardInspectorMode === "edit" && getCardEntryById(editingCardId) === null) {

        showCardValidationMessage("This card no longer exists.");

        return false;

    }

    return true;

}

// MARK: - Card Data Creation

function createCardData(existingCard = null) {

    const timestamp = new Date().toISOString();

    const card = {

        ...existingCard,

        // Identity

        id: existingCard !== null ? existingCard.id : nextCardId++,

        // Card Information

        name: cardNameInput.value.trim(),
        number: cardNumberInput.value.trim(),
        set: cardSetInput.value.trim(),
        language: cardLanguageInput.value,
        rarity: cardRarityInput.value.trim(),
        condition: cardConditionInput.value,

        // Card Images

        frontImage: cardImageDrafts.front.data,
        frontImageName: cardImageDrafts.front.fileName,

        backImage: cardImageDrafts.back.data,
        backImageName: cardImageDrafts.back.fileName,

        // Card Value

        purchasePrice: getCardPrice(cardPurchasePriceInput),
        currentValue: getCardPrice(cardCurrentValueInput),

        // Card Grading

        gradingCompany: cardGradingCompanyInput.value,
        grade: cardGradingCompanyInput.value !== "" ? cardGradeInput.value.trim() : "",

        // Card Notes

        notes: cardNotesInput.value.trim(),

        // Favorites

        isFavorite: existingCard !== null ? existingCard.isFavorite : false,

        // Metadata

        createdAt: existingCard !== null ? existingCard.createdAt : timestamp,
        updatedAt: timestamp

    };

    return card;

}

// MARK: - Card Collection Navigation

function showCardCollection(collection) {

    searchInput.value = "";

    clearFilterSelections();
    closeFilterPopover();

    const item = collectionList.querySelector(`[data-collection-id="${collection.id}"]`);

    if (item !== null) {

        selectSidebarItem(item, collection);

    } else {

        selectSidebarItem(sidebarItems[0]);

    }

}

// MARK: - Card Visibility

function revealCard(card) {

    const container = activeCardViewMode === "grid" ? cardGrid : cardListBody;

    const item = container.querySelector(`[data-card-id="${card.id}"]`);

    if (item !== null) {

        item.scrollIntoView({
            block: "nearest",
            inline: "nearest"
        });

    }

}

// MARK: - Card Creation

function createCard(collection) {

    const card = createCardData();

    collection.cards.push(card);

    persistLibraryChanges({ updatedCards: [{ card: card, collection: collection }] });

    clearCardSelection();
    closeCardInspector();

    showCardCollection(collection);

    revealCard(card);

}

// MARK: - Card Update

function updateCard(collection) {

    const entry = getCardEntryById(editingCardId);

    if (entry === null) {

        showCardValidationMessage("This card no longer exists.");

        return;

    }

    const originalCollection = entry.collection;

    const index = originalCollection.cards.findIndex(card => {
        return card.id === editingCardId;
    });

    if (index === -1) {

        showCardValidationMessage("Unable to update this card.");

        return;

    }

    const updatedCard = createCardData(entry.card);

    if (originalCollection.id === collection.id) {

        originalCollection.cards[index] = updatedCard;

    } else {

        originalCollection.cards.splice(index, 1);

        collection.cards.push(updatedCard);

    }

    persistLibraryChanges({ updatedCards: [{ card: updatedCard, collection: collection }] });

    clearCardSelection();
    closeCardInspector();

    showCardCollection(collection);

    selectCard(updatedCard.id);

    revealCard(updatedCard);

}

// MARK: - Card Save

function saveCard() {

    if (cardInspector.hidden || confirmationDialog.open) {
        return;
    }

    closeFloatingDropdown();

    if (!validateCardForm()) {
        return;
    }

    const collection = getSelectedCardCollection();

    if (collection === null) {
        return;
    }

    if (cardInspectorMode === "edit") {

        updateCard(collection);

    } else {

        createCard(collection);

    }

}

// MARK: - Delete Card Button Initialization

function initializeDeleteCardButton() {

    deleteCardButton.id = "deleteCardButton";
    deleteCardButton.type = "button";
    deleteCardButton.className = "toolbar-button";
    deleteCardButton.title = "Delete selected card";
    deleteCardButton.disabled = true;

    deleteCardButton.setAttribute("aria-label", "Delete selected card");
    deleteCardButton.setAttribute("aria-haspopup", "dialog");
    deleteCardButton.setAttribute("aria-controls", "confirmationDialog");

    deleteCardButton.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 6h18"/>
            <path d="M8 6V3h8v3"/>
            <path d="M5 6l1 15h12l1-15"/>
            <path d="M10 10v7"/>
            <path d="M14 10v7"/>
        </svg>
    `;

    addCardButton.before(deleteCardButton);

}

// MARK: - Edit Card Button Initialization

function initializeEditCardButton() {

    editCardButton.id = "editCardButton";
    editCardButton.type = "button";
    editCardButton.className = "toolbar-button";
    editCardButton.title = "Edit selected card";
    editCardButton.disabled = true;

    editCardButton.setAttribute("aria-label", "Edit selected card");
    editCardButton.setAttribute("aria-controls", cardInspector.id);
    editCardButton.setAttribute("aria-expanded", "false");

    editCardButton.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>
            <path d="m14.5 5.5 4 4"/>
        </svg>
    `;

    deleteCardButton.after(editCardButton);

    updateEditCardButton();

}

// MARK: - Confirmation Dialog Initialization

function initializeConfirmationDialog() {

    confirmationDialog.id = "confirmationDialog";
    confirmationDialog.className = "confirmation-dialog";

    confirmationDialog.setAttribute("aria-labelledby", "confirmationDialogTitle");
    confirmationDialog.setAttribute("aria-describedby", "confirmationDialogDescription");

    const content = document.createElement("div");

    content.className = "confirmation-dialog-content";

    confirmationDialogIcon.className = "confirmation-dialog-icon";

    confirmationDialogTitle.id = "confirmationDialogTitle";
    confirmationDialogTitle.className = "confirmation-dialog-title";

    confirmationDialogDescription.id = "confirmationDialogDescription";
    confirmationDialogDescription.className = "confirmation-dialog-description";

    const actions = document.createElement("div");

    actions.className = "confirmation-dialog-actions";

    confirmationCancelButton.type = "button";
    confirmationCancelButton.className = "confirmation-cancel-button";
    confirmationCancelButton.textContent = "Cancel";
    confirmationCancelButton.autofocus = true;

    confirmationActionButton.type = "button";
    confirmationActionButton.className = "confirmation-delete-button";

    actions.appendChild(confirmationCancelButton);
    actions.appendChild(confirmationActionButton);

    content.appendChild(confirmationDialogIcon);
    content.appendChild(confirmationDialogTitle);
    content.appendChild(confirmationDialogDescription);
    content.appendChild(actions);

    confirmationDialog.appendChild(content);

    document.body.appendChild(confirmationDialog);

}

// MARK: - Confirmation Dialog Open

function openConfirmationDialog(action, cardId = null) {

    if (confirmationDialog.open) {
        return;
    }

    closeFloatingDropdown();
    closeFilterPopover();

    pendingConfirmationAction = action;
    pendingConfirmationCardId = cardId;

    confirmationDialog.showModal();

    confirmationCancelButton.focus();

}

// MARK: - Confirmation Dialog Close

function closeConfirmationDialog(restoreFocus = true) {

    const previousAction = pendingConfirmationAction;

    pendingConfirmationAction = null;
    pendingConfirmationCardId = null;

    pendingDeleteCardIds = [];
    pendingDeleteCollectionId = null;
    pendingRestoreBackup = null;

    if (confirmationDialog.open) {

        confirmationDialog.close();

    }

    if (!restoreFocus) {
        return;
    }

    if (previousAction === "restoreBackup") {

        exportButton.focus({ preventScroll: true });

        return;

    }

    if (previousAction === "switch") {

        focusSelectedCard();

        return;

    }

    if (previousAction === "deleteCollection") {

        if (!deleteCollectionButton.disabled) {

            deleteCollectionButton.focus({ preventScroll: true });

        }

        return;

    }

    if (!deleteCardButton.disabled) {

        deleteCardButton.focus({ preventScroll: true });

    }

}

// MARK: - Delete Card Dialog Open

function openDeleteCardDialog() {

    if (confirmationDialog.open || deleteCardButton.disabled) {
        return;
    }

    const entries = getSelectedCardEntries();
    const count = entries.length;

    if (count === 0) {
        return;
    }

    pendingDeleteCardIds = entries.map(entry => entry.card.id);

    confirmationDialogIcon.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 6h18"/>
            <path d="M8 6V3h8v3"/>
            <path d="M5 6l1 15h12l1-15"/>
            <path d="M10 10v7"/>
            <path d="M14 10v7"/>
        </svg>
    `;

    confirmationDialogDescription.replaceChildren();

    if (count === 1) {

        const card = entries[0].card;
        const cardNumber = card.number;

        confirmationDialogTitle.textContent = "Delete Card?";

        confirmationDialogName.textContent = cardNumber !== "" ? `${card.name} (${cardNumber})` : card.name;

        confirmationDialogDescription.append("Are you sure you want to delete ");
        confirmationDialogDescription.appendChild(confirmationDialogName);
        confirmationDialogDescription.append("? This action cannot be undone.");

        confirmationActionButton.textContent = "Delete Card";

    } else {

        confirmationDialogTitle.textContent = `Delete ${count} Cards?`;

        confirmationDialogName.textContent = `${count} selected cards`;

        confirmationDialogDescription.append("Are you sure you want to delete the ");
        confirmationDialogDescription.appendChild(confirmationDialogName);
        confirmationDialogDescription.append("? This action cannot be undone.");

        confirmationActionButton.textContent = `Delete ${count} Cards`;

    }

    openConfirmationDialog("delete");

}

// MARK: - Discard Changes Dialog Open

function openDiscardChangesDialog(cardId) {

    if (confirmationDialog.open) {
        return;
    }

    const currentEntry = getCardEntryById(editingCardId);
    const nextEntry = getCardEntryById(cardId);

    if (currentEntry === null || nextEntry === null) {
        return;
    }

    confirmationDialogIcon.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M10.3 3.9 2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/>
            <path d="M12 9v4"/>
            <path d="M12 17h.01"/>
        </svg>
    `;

    confirmationDialogTitle.textContent = "Unsaved Changes";

    confirmationDialogName.textContent = currentEntry.card.name;

    confirmationDialogDescription.replaceChildren();

    confirmationDialogDescription.append("You have unsaved changes to ");
    confirmationDialogDescription.appendChild(confirmationDialogName);
    confirmationDialogDescription.append(". Discard these changes and switch to another card?");

    confirmationActionButton.textContent = "Discard Changes";

    openConfirmationDialog("switch", cardId);

}

// MARK: - Confirmation Dialog Action

function confirmDialogAction() {

    if (!confirmationDialog.open) {
        return;
    }

    const action = pendingConfirmationAction;
    const cardId = pendingConfirmationCardId;
    const deleteIds = [...pendingDeleteCardIds];
    const collectionId = pendingDeleteCollectionId;
    const backup = pendingRestoreBackup;

    closeConfirmationDialog(false);

    if (action === "restoreBackup" && backup !== null) {

        restoreBackupLibrary(backup);

        return;

    }

    if (action === "delete") {

        deleteCards(deleteIds);

        addCardButton.focus({ preventScroll: true });

    }

    if (action === "switch" && cardId !== null) {

        switchEditedCard(cardId);

        focusSelectedCard();

    }

    if (action === "deleteCollection" && collectionId !== null) {

        if (activeCollection !== null && activeCollection.id === collectionId) {

            deleteCollection();

        }

        addCollectionButton.focus({ preventScroll: true });

    }

}

// MARK: - Card Deletion

function deleteCard(cardId) {

    return deleteCards([cardId]) > 0;

}

// MARK: - Multiple Card Deletion

function deleteCards(cardIds) {

    const ids = new Set(cardIds);

    if (ids.size === 0) {
        return 0;
    }

    let deletedCount = 0;
    const deletedIds = [];

    for (const collection of collections) {

        for (let index = collection.cards.length - 1; index >= 0; index--) {

            const card = collection.cards[index];

            if (!ids.has(card.id)) {
                continue;
            }

            collection.cards.splice(index, 1);

            selectedCardIds.delete(card.id);

            deletedCount += 1;
            deletedIds.push(card.id);

        }

    }

    if (deletedIds.length > 0) {

        persistLibraryChanges({ deletedCardIds: deletedIds });

    }

    updateLibraryView();

    return deletedCount;

}

// MARK: - Card Actions Initialization

function initializeCardActions() {

    initializeDeleteCardButton();
    initializeEditCardButton();
    initializeConfirmationDialog();

    updateCardActionButtons();
    updateCardInspectorModeControls();

}


// MARK: - Export Scope Entries

function getExportEntries(scope) {

    const entries = collections.flatMap(collection => {
        return collection.cards.map(card => ({ card: card, collection: collection }));
    });

    if (scope === "collection") {
        return entries.filter(entry => entry.collection === activeCollection);
    }

    if (scope === "selected") {
        return entries.filter(entry => selectedCardIds.has(entry.card.id));
    }

    if (scope === "favorites") {
        return entries.filter(entry => entry.card.isFavorite === true);
    }

    return entries;

}

// MARK: - Export Scope Labels

function getExportScopeLabel(scope) {

    if (scope === "backup") return "Backup";

    if (scope === "collection") return activeCollection?.name ?? "Current Collection";
    if (scope === "selected") return "Selected Cards";
    if (scope === "favorites") return "Favorites";

    return "All Cards";

}

// MARK: - Export Card Fields

function getExportCardFields(entry) {

    const card = entry.card;

    return [
        entry.collection.name,
        card.name,
        card.number,
        card.set,
        card.language,
        card.rarity,
        card.condition,
        card.purchasePrice,
        card.currentValue,
        card.gradingCompany,
        card.grade,
        card.isFavorite === true ? "Yes" : "No",
        card.notes
    ];

}

// MARK: - Export Text List

function createExportText(entries, scope) {

    const total = entries.reduce((sum, entry) => {
        const value = entry.card.currentValue;
        return sum + (Number.isFinite(value) && value >= 0 ? value : 0);
    }, 0);

    const lines = [
        "DIGITAL CARD LIBRARY",
        "",
        `Scope: ${getExportScopeLabel(scope)}`,
        `Total Cards: ${entries.length}`,
        `Total Value: ${formatStatisticsCurrency(total)}`,
        "",
        "────────────────────────"
    ];

    entries.forEach((entry, index) => {

        const card = entry.card;
        const fields = getExportCardFields(entry);
        const number = String(index + 1).padStart(2, "0");

        lines.push("", `${number}. ${card.name}`);

        const labels = ["Collection", "Name", "Number", "Set", "Language", "Rarity", "Condition", "Purchase Price", "Current Value", "Grading Company", "Grade", "Favorite", "Notes"];

        fields.forEach((value, fieldIndex) => {

            if (fieldIndex === 1 || value === null || value === undefined || value === "") return;

            const formatted = (fieldIndex === 7 || fieldIndex === 8) && Number.isFinite(value) ? formatStatisticsCurrency(value) : String(value);

            lines.push(`    ${labels[fieldIndex]}: ${formatted.replace(/\r?\n/g, "\n    ")}`);

        });

    });

    return lines.join("\n") + "\n";

}

// MARK: - Export CSV Field

function formatExportCSVField(value) {

    let text = String(value ?? "");

    // Prevent user-entered text from being interpreted as a spreadsheet formula.
    if (typeof value !== "number" && /^[\s\uFEFF]*[=+\-@]/.test(text)) {
        text = "'" + text;
    }

    return `"${text.replace(/"/g, '""')}"`;

}

// MARK: - Export CSV

function createExportCSV(entries) {

    const headers = ["Collection", "Name", "Number", "Set", "Language", "Rarity", "Condition", "Purchase Price (EUR)", "Current Value (EUR)", "Grading Company", "Grade", "Favorite", "Notes"];
    const rows = [headers, ...entries.map(getExportCardFields)];

    return "\uFEFF" + rows.map(row => row.map(formatExportCSVField).join(",")).join("\r\n") + "\r\n";

}

// MARK: - Export File Download

function downloadExportFile(content, scope, extension, mimeType) {

    const name = getExportScopeLabel(scope).replace(/[<>:"/\\|?*\x00-\x1F]/g, "_").trim() || "Cards";
    const date = new Date().toISOString().slice(0, 10);
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `Digital Card Library - ${name} - ${date}.${extension}`;
    link.hidden = true;

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

}

// MARK: - Export Clipboard

async function copyExportList(content) {

    if (navigator.clipboard && window.isSecureContext) {
        try {
            await navigator.clipboard.writeText(content);
            return;
        } catch (error) {
            // Fall back to the browser's legacy copy command.
        }
    }

    const previousFocus = document.activeElement;
    const input = document.createElement("textarea");

    input.value = content;
    input.readOnly = true;
    input.className = "export-clipboard-input";
    exportPopover.appendChild(input);
    input.focus();
    input.select();

    try {
        if (!document.execCommand("copy")) throw new Error("Clipboard access denied.");
    } finally {
        input.remove();
        previousFocus?.focus({ preventScroll: true });
    }

}

// MARK: - Export Status

function setExportStatus(message, error = false) {

    exportStatus.textContent = message;
    exportStatus.classList.toggle("error", error);

}

// MARK: - Export Scope Update

function updateExportScope() {

    const count = getExportEntries(exportScope.value).length;

    exportCount.textContent = `${count} ${count === 1 ? "card" : "cards"}`;
    exportTextButton.disabled = count === 0;
    exportCSVButton.disabled = count === 0;
    exportCopyButton.disabled = count === 0;

    setExportStatus("");

}

// MARK: - Export Scope Options

function prepareExportScope() {

    exportScope.replaceChildren();

    const options = [
        { value: "all", label: "All Cards" },
        { value: "collection", label: "Current Collection" },
        { value: "selected", label: "Selected Cards" },
        { value: "favorites", label: "Favorites" }
    ];

    options.forEach(item => {

        const option = createFilterOption(item.value, item.label);

        option.disabled = (item.value === "collection" && activeCollection === null) || (item.value === "selected" && selectedCardIds.size === 0);

        if (item.value === "collection" && activeCollection !== null) {
            option.textContent = `Current Collection (${activeCollection.name})`;
        }

        exportScope.appendChild(option);

    });

    exportScope.value = selectedCardIds.size > 0 ? "selected" : activeCollection !== null ? "collection" : activeView === "Favorites" ? "favorites" : "all";

    updateExportScope();

}

// MARK: - Export Popover Position

function positionExportPopover() {

    const bounds = exportButton.getBoundingClientRect();
    const width = Math.min(280, window.innerWidth - 16);
    const left = Math.max(8, Math.min(bounds.right - width, window.innerWidth - width - 8));
    const top = bounds.bottom + 10;

    exportPopover.style.width = `${width}px`;
    exportPopover.style.left = `${left}px`;
    exportPopover.style.top = `${top}px`;
    exportPopover.style.maxHeight = `${Math.max(0, window.innerHeight - top - 8)}px`;

}

// MARK: - Export Popover Close

function closeExportPopover(restoreFocus = false) {

    if (exportPopover.hidden) return;

    exportPopover.hidden = true;
    exportButton.classList.remove("active");
    exportButton.setAttribute("aria-expanded", "false");

    if (restoreFocus) exportButton.focus({ preventScroll: true });

}

// MARK: - Export Popover Toggle

function toggleExportPopover() {

    if (!exportPopover.hidden) {
        closeExportPopover(true);
        return;
    }

    closeFloatingDropdown();
    closeFilterPopover();
    prepareExportScope();
    positionExportPopover();

    exportPopover.hidden = false;
    exportButton.classList.add("active");
    exportButton.setAttribute("aria-expanded", "true");
    exportScope.focus({ preventScroll: true });

}

// MARK: - Export Action

async function exportCards(format) {

    const scope = exportScope.value;
    const entries = getExportEntries(scope);

    if (entries.length === 0) {
        updateExportScope();
        return;
    }

    try {

        if (format === "copy") {
            await copyExportList(createExportText(entries, scope));
            setExportStatus("List copied.");
        } else if (format === "csv") {
            downloadExportFile(createExportCSV(entries), scope, "csv", "text/csv;charset=utf-8");
            setExportStatus("CSV download started.");
        } else {
            downloadExportFile(createExportText(entries, scope), scope, "txt", "text/plain;charset=utf-8");
            setExportStatus("Text download started.");
        }

    } catch (error) {

        console.error("Digital Card Library export:", error);
        setExportStatus(format === "copy" ? "Unable to copy. Try the text file instead." : "Unable to export cards.", true);

    }

}

// MARK: - Export Option Button

function initializeExportOption(button, label, icon, format) {

    button.type = "button";
    button.className = "export-option-button";
    button.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg>`;
    button.appendChild(document.createTextNode(label));
    button.addEventListener("click", () => exportCards(format));

}

// MARK: - Export Initialization

function initializeExportSystem() {

    exportButton.id = "exportButton";
    exportButton.type = "button";
    exportButton.className = "toolbar-button";
    exportButton.title = "Export cards";
    exportButton.setAttribute("aria-label", "Export cards");
    exportButton.setAttribute("aria-controls", "exportPopover");
    exportButton.setAttribute("aria-expanded", "false");
    exportButton.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>`;

    addCardButton.before(exportButton);

    exportPopover.id = "exportPopover";
    exportPopover.className = "export-popover";
    exportPopover.hidden = true;
    exportPopover.setAttribute("role", "group");
    exportPopover.setAttribute("aria-label", "Export cards");

    const title = document.createElement("h2");
    title.className = "export-title";
    title.textContent = "Export Cards";

    const label = document.createElement("label");
    label.className = "export-label";
    label.htmlFor = "exportScope";
    label.textContent = "Export Scope";

    exportScope.id = "exportScope";
    exportScope.className = "export-scope";
    exportCount.className = "export-count";
    exportStatus.className = "export-status";
    exportStatus.setAttribute("role", "status");

    initializeExportOption(exportTextButton, "Text File (.txt)", '<path d="M14 2H6v20h12V6zM14 2v5h5M9 12h6m-6 4h6"/>', "txt");
    initializeExportOption(exportCSVButton, "CSV File (.csv)", '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16"/>', "csv");
    initializeExportOption(exportCopyButton, "Copy as List", '<rect x="8" y="7" width="12" height="14" rx="2"/><path d="M16 7V3H4v14h4"/>', "copy");

    const options = document.createElement("div");
    options.className = "export-options";
    options.append(exportTextButton, exportCSVButton, exportCopyButton);

    exportPopover.append(title, label, exportScope, exportCount, options, exportStatus);
    document.body.appendChild(exportPopover);

    exportButton.addEventListener("click", toggleExportPopover);
    exportScope.addEventListener("change", updateExportScope);

    document.addEventListener("click", event => {
        if (!exportPopover.hidden && !exportPopover.contains(event.target) && !exportButton.contains(event.target)) {
            closeExportPopover();
        }
    });

    window.addEventListener("resize", () => {
        if (!exportPopover.hidden) positionExportPopover();
    });

}

// MARK: - Backup Data Creation

function createLibraryBackup() {

    return {
        format: "DigitalCardLibrary",
        version: 1,
        exportedAt: new Date().toISOString(),
        nextCollectionId: nextCollectionId,
        nextCardId: nextCardId,
        collections: collections
    };

}

// MARK: - Backup Export

function exportLibraryBackup() {

    try {

        const content = JSON.stringify(createLibraryBackup());

        downloadExportFile(content, "backup", "json", "application/json;charset=utf-8");

        setExportStatus("Full library backup download started.");

    } catch (error) {

        console.error("Digital Card Library backup:", error);
        setExportStatus("Unable to create library backup.", true);

    }

}

// MARK: - Backup Identifier Validation

function isValidBackupId(value) {

    return Number.isSafeInteger(value) && value > 0 && value < Number.MAX_SAFE_INTEGER;

}

// MARK: - Backup Card Validation

function validateBackupCard(card, cardIds) {

    if (!card || typeof card !== "object" || !isValidBackupId(card.id) || cardIds.has(card.id)) {
        throw new Error("Invalid or duplicate card identifier.");
    }

    const fields = [
        "name", "number", "set", "language", "rarity", "condition",
        "frontImage", "frontImageName", "backImage", "backImageName",
        "gradingCompany", "grade", "notes", "createdAt", "updatedAt"
    ];

    const restoredCard = { id: card.id };

    for (const field of fields) {

        if (typeof card[field] !== "string") {
            throw new Error(`Invalid card field: ${field}.`);
        }

        restoredCard[field] = card[field];

    }

    if (card.name.trim() === "" || !Number.isFinite(Date.parse(card.createdAt)) || !Number.isFinite(Date.parse(card.updatedAt))) {
        throw new Error("Invalid card name or date.");
    }

    for (const field of ["frontImage", "backImage"]) {

        const image = card[field];

        if (image !== "" && !/^data:image\/[a-z0-9.+-]+;base64,[a-z0-9+/]+={0,2}$/i.test(image)) {
            throw new Error("Invalid embedded card image.");
        }

    }

    for (const field of ["purchasePrice", "currentValue"]) {

        const value = card[field];

        if (value !== null && (typeof value !== "number" || !Number.isFinite(value) || value < 0)) {
            throw new Error(`Invalid card price: ${field}.`);
        }

        restoredCard[field] = value;

    }

    if (typeof card.isFavorite !== "boolean") {
        throw new Error("Invalid card favorite state.");
    }

    restoredCard.isFavorite = card.isFavorite;

    cardIds.add(card.id);

    return restoredCard;

}

// MARK: - Backup Library Validation

function validateLibraryBackup(backup) {

    if (!backup || backup.format !== "DigitalCardLibrary" || backup.version !== 1 || !Array.isArray(backup.collections)) {
        throw new Error("Unsupported Digital Card Library backup format.");
    }

    const collectionIds = new Set();
    const collectionNames = new Set();
    const cardIds = new Set();
    const collectionRecords = [];
    const cardRecords = [];

    for (const collection of backup.collections) {

        if (!collection || !isValidBackupId(collection.id) || collectionIds.has(collection.id) || typeof collection.name !== "string" || collection.name.trim() === "" || !Array.isArray(collection.cards)) {
            throw new Error("Invalid or duplicate collection.");
        }

        const name = collection.name.trim().toLowerCase();

        if (collectionNames.has(name)) {
            throw new Error("Duplicate collection name.");
        }

        if (collection.targetCards !== null && (!Number.isSafeInteger(collection.targetCards) || collection.targetCards < 1)) {
            throw new Error("Invalid collection target.");
        }

        collectionIds.add(collection.id);
        collectionNames.add(name);

        collectionRecords.push({
            id: collection.id,
            name: collection.name,
            targetCards: collection.targetCards
        });

        for (const card of collection.cards) {

            const restoredCard = validateBackupCard(card, cardIds);

            cardRecords.push({
                id: restoredCard.id,
                collectionId: collection.id,
                card: restoredCard
            });

        }

    }

    if (!Number.isSafeInteger(backup.nextCollectionId) || backup.nextCollectionId < 1 || !Number.isSafeInteger(backup.nextCardId) || backup.nextCardId < 1) {
        throw new Error("Invalid backup identifier counters.");
    }

    return {
        collections: collectionRecords,
        cards: cardRecords,
        settings: {
            id: "library",
            nextCollectionId: restoreNextStorageId(collectionRecords, backup.nextCollectionId),
            nextCardId: restoreNextStorageId(cardRecords, backup.nextCardId)
        }
    };

}

// MARK: - Backup Storage Readiness

function isBackupStorageReady() {

    return libraryDatabase !== null && !storageTransactionActive && pendingCollectionRecords.size === 0 && pendingCardRecords.size === 0;

}

// MARK: - Backup File Selection

function openBackupFileBrowser() {

    if (backupImportActive || confirmationDialog.open) return;

    if (!cardInspector.hidden) {
        setExportStatus("Save or close the card editor before restoring a backup.", true);
        return;
    }

    if (!isBackupStorageReady()) {
        setExportStatus("Local storage is busy or has unsaved changes. Try again after saving.", true);
        return;
    }

    backupFileInput.value = "";
    backupFileInput.click();

}

// MARK: - Backup File Reading

async function readBackupFile(file) {

    if (!file || backupImportActive || confirmationDialog.open) return;

    backupImportActive = true;
    setExportStatus("Checking backup file...");

    try {

        const content = await file.text();
        const backup = validateLibraryBackup(JSON.parse(content.replace(/^\uFEFF/, "")));

        // Validate image decoding before showing the destructive action.

        for (const record of backup.cards) {

            for (const image of [record.card.frontImage, record.card.backImage]) {

                if (image !== "") await validateCardImageData(image);

            }

        }

        if (!cardInspector.hidden || !isBackupStorageReady() || confirmationDialog.open) {
            throw new Error("Close the card editor and wait for pending changes to save.");
        }

        openRestoreBackupDialog(backup);

    } catch (error) {

        console.error("Digital Card Library backup validation:", error);
        setExportStatus(`Unable to open backup: ${error.message}`, true);

        if (exportPopover.hidden) window.alert("Unable to open backup. No saved data was changed.");

    } finally {

        backupImportActive = false;
        backupFileInput.value = "";

    }

}

// MARK: - Backup Restore Confirmation

function openRestoreBackupDialog(backup) {

    if (confirmationDialog.open) return;

    pendingRestoreBackup = backup;

    const currentCount = collections.reduce((count, collection) => count + collection.cards.length, 0);
    const collectionCount = backup.collections.length;
    const cardCount = backup.cards.length;

    closeExportPopover();

    confirmationDialogIcon.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.3 3.9 2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></svg>`;
    confirmationDialogTitle.textContent = "Restore Library?";
    confirmationDialogName.textContent = `${collectionCount} ${collectionCount === 1 ? "collection" : "collections"} and ${cardCount} ${cardCount === 1 ? "card" : "cards"}`;
    confirmationDialogDescription.replaceChildren();
    confirmationDialogDescription.append("Restore ", confirmationDialogName, ` from this backup? Your current library (${collections.length} ${collections.length === 1 ? "collection" : "collections"}, ${currentCount} ${currentCount === 1 ? "card" : "cards"}) will be replaced, including images and favorites. Export your current library first if you want to keep it. This action cannot be undone.`);
    confirmationActionButton.textContent = "Restore Library";

    openConfirmationDialog("restoreBackup");

}

// MARK: - Backup Atomic Storage Replacement

function replaceLibraryStorage(backup) {

    return new Promise((resolve, reject) => {

        const transaction = libraryDatabase.transaction(["collections", "cards", "settings"], "readwrite");

        transaction.oncomplete = () => resolve();
        transaction.onabort = () => reject(transaction.error || new Error("Backup transaction aborted."));

        try {

            const collectionStore = transaction.objectStore("collections");
            const cardStore = transaction.objectStore("cards");
            const settingsStore = transaction.objectStore("settings");

            collectionStore.clear();
            cardStore.clear();

            for (const record of backup.collections) collectionStore.put(record);
            for (const record of backup.cards) cardStore.put(record);

            settingsStore.put(backup.settings);

        } catch (error) {

            transaction.abort();
            reject(error);

        }

    });

}

// MARK: - Backup Restore Action

async function restoreBackupLibrary(backup) {

    if (!isBackupStorageReady() || !cardInspector.hidden) {
        window.alert("Restore canceled: local storage is busy or the card editor is open. No saved data was changed.");
        return;
    }

    document.body.inert = true;
    storageTransactionActive = true;

    try {

        await replaceLibraryStorage(backup);

    } catch (error) {

        console.error("Digital Card Library restore:", error);
        storageTransactionActive = false;
        document.body.inert = libraryDatabase === null;
        window.alert("Unable to restore the backup. Your previous saved library has not been replaced.");
        return;

    }

    storageTransactionActive = false;

    // Reload from the committed database rather than mixing old and new UI state.

    window.location.reload();

}

// MARK: - Backup Controls Initialization

function initializeBackupControls() {

    const section = document.createElement("div");
    section.className = "export-options";

    const label = document.createElement("span");
    label.className = "export-label";
    label.textContent = "Full Library · Backup & Restore";

    const backupButton = document.createElement("button");
    backupButton.id = "backupExportButton";
    backupButton.type = "button";
    backupButton.className = "export-option-button";
    backupButton.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>`;
    backupButton.appendChild(document.createTextNode("Create Backup (.json)"));
    backupButton.addEventListener("click", exportLibraryBackup);

    const restoreButton = document.createElement("button");
    restoreButton.id = "backupRestoreButton";
    restoreButton.type = "button";
    restoreButton.className = "export-option-button";
    restoreButton.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m-5 5 5-5 5 5M4 16v4h16v-4"/></svg>`;
    restoreButton.appendChild(document.createTextNode("Restore Backup (.json)"));
    restoreButton.addEventListener("click", openBackupFileBrowser);

    backupFileInput.type = "file";
    backupFileInput.accept = ".json,application/json";
    backupFileInput.hidden = true;
    backupFileInput.addEventListener("change", () => readBackupFile(backupFileInput.files[0]));

    section.append(label, backupButton, restoreButton);
    exportPopover.insertBefore(section, exportStatus);
    document.body.appendChild(backupFileInput);

}

// MARK: - Statistics Element Creation

function createStatisticsElement(tag, className, content = "") {

    const element = document.createElement(tag);

    element.className = className;
    element.textContent = content;

    return element;

}

// MARK: - Statistics Collection Selection

function getStatisticsCollections() {

    const collectionId = statisticsCollectionFilter.value;

    if (collectionId === "") {
        return collections;
    }

    return collections.filter(collection => {
        return String(collection.id) === collectionId;
    });

}

// MARK: - Statistics Total Cards

function getStatisticsTotalCards(items) {

    return items.reduce((total, collection) => {

        return total + collection.cards.length;

    }, 0);

}

// MARK: - Statistics Total Value

function getStatisticsTotalValue(items) {

    return items.reduce((total, collection) => {

        const collectionValue = collection.cards.reduce((value, card) => {

            const currentValue = card.currentValue;

            return value + (Number.isFinite(currentValue) && currentValue >= 0 ? currentValue : 0);

        }, 0);

        return total + collectionValue;

    }, 0);

}

// MARK: - Statistics Currency Formatting

function formatStatisticsCurrency(value) {

    return new Intl.NumberFormat("en-IE", {
        style: "currency",
        currency: "EUR"
    }).format(value);

}

// MARK: - Statistics Unique Cards

function getStatisticsUniqueCards(collection) {

    const cardNumbers = new Set();

    collection.cards.forEach(card => {

        const number = String(card.number ?? "").trim().toUpperCase();

        if (number !== "") {

            cardNumbers.add(number);

        }

    });

    return cardNumbers.size;

}

// MARK: - Statistics Target Cards

function getStatisticsTargetCards(collection) {

    const target = collection.targetCards;

    if (!Number.isSafeInteger(target) || target <= 0) {
        return null;
    }

    return target;

}

// MARK: - Statistics Missing Cards

function getStatisticsMissingCards(collection) {

    const target = getStatisticsTargetCards(collection);

    if (target === null) {
        return null;
    }

    const owned = getStatisticsUniqueCards(collection);

    return Math.max(0, target - owned);

}

// MARK: - Statistics Progress Calculation

function getStatisticsProgress(collection) {

    const target = getStatisticsTargetCards(collection);

    if (target === null) {
        return null;
    }

    const owned = getStatisticsUniqueCards(collection);

    return Math.min(100, owned / target * 100);

}

// MARK: - Statistics Metric Creation

function createStatisticsMetric(label, value) {

    const element = createStatisticsElement("div", "statistics-metric");

    const title = createStatisticsElement("span", "statistics-metric-label", label);
    const valueElement = createStatisticsElement("strong", "statistics-metric-value", String(value));

    element.appendChild(title);
    element.appendChild(valueElement);

    return {
        element: element,
        value: valueElement
    };

}

// MARK: - Statistics Summary Creation

function createStatisticsSummary(items) {

    const summary = createStatisticsElement("div", "statistics-summary");

    const totalCards = getStatisticsTotalCards(items);
    const totalValue = getStatisticsTotalValue(items);

    const cardsMetric = createStatisticsMetric("Total Cards", totalCards);
    const valueMetric = createStatisticsMetric("Total Value", formatStatisticsCurrency(totalValue));

    cardsMetric.element.classList.add("statistics-summary-card");
    valueMetric.element.classList.add("statistics-summary-card");

    summary.appendChild(cardsMetric.element);
    summary.appendChild(valueMetric.element);

    return summary;

}

// MARK: - Statistics Target Input Creation

function createStatisticsTargetInput(collection) {

    const container = createStatisticsElement("div", "statistics-metric");

    const label = createStatisticsElement("span", "statistics-metric-label", "Target Cards");

    // Display

    const display = createStatisticsElement("div", "statistics-target-display");

    const value = createStatisticsElement("strong", "statistics-metric-value", String(getStatisticsTargetCards(collection) ?? "—"));

    const editButton = document.createElement("button");

    editButton.type = "button";
    editButton.className = "statistics-target-action statistics-target-edit-button";
    editButton.title = "Edit target cards";
    editButton.setAttribute("aria-label", "Edit target cards");

    editButton.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>
            <path d="m14.5 5.5 4 4"/>
        </svg>
    `;

    display.appendChild(value);
    display.appendChild(editButton);

    // Editor

    const editor = createStatisticsElement("div", "statistics-target-editor");

    editor.hidden = true;

    const input = document.createElement("input");

    input.id = `statisticsTarget${collection.id}`;
    input.className = "statistics-target-input";
    input.type = "number";
    input.min = "1";
    input.max = String(Number.MAX_SAFE_INTEGER);
    input.step = "1";
    input.placeholder = "Not set";
    input.autocomplete = "off";
    input.value = getStatisticsTargetCards(collection) ?? "";

    input.setAttribute("aria-label", "Target Cards");

    const saveButton = document.createElement("button");

    saveButton.type = "button";
    saveButton.className = "statistics-target-action statistics-target-save-button";
    saveButton.title = "Save target cards";
    saveButton.setAttribute("aria-label", "Save target cards");

    saveButton.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m5 12 4 4L19 6"/>
        </svg>
    `;

    editor.appendChild(input);
    editor.appendChild(saveButton);

    // Validation

    const error = createStatisticsElement("span", "statistics-target-error");

    error.id = `statisticsTargetError${collection.id}`;
    error.hidden = true;

    input.setAttribute("aria-describedby", error.id);

    // Container

    container.appendChild(label);
    container.appendChild(display);
    container.appendChild(editor);
    container.appendChild(error);

    return {
        element: container,
        display: display,
        value: value,
        editButton: editButton,
        editor: editor,
        input: input,
        saveButton: saveButton,
        error: error
    };

}

// MARK: - Statistics Progress Creation

function createStatisticsProgress() {

    const container = createStatisticsElement("div", "statistics-progress");

    const track = createStatisticsElement("div", "statistics-progress-track");
    const fill = createStatisticsElement("div", "statistics-progress-fill");

    const description = createStatisticsElement("div", "statistics-progress-description");

    const count = createStatisticsElement("span", "statistics-progress-count");
    const percentage = createStatisticsElement("span", "statistics-progress-percentage");

    track.setAttribute("role", "progressbar");
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", "100");

    track.appendChild(fill);

    description.appendChild(count);
    description.appendChild(percentage);

    container.appendChild(track);
    container.appendChild(description);

    return {
        element: container,
        track: track,
        fill: fill,
        count: count,
        percentage: percentage
    };

}

// MARK: - Statistics Collection Progress Update

function updateStatisticsCollectionProgress(collection, missingMetric, progressView) {

    const target = getStatisticsTargetCards(collection);
    const owned = getStatisticsUniqueCards(collection);
    const missing = getStatisticsMissingCards(collection);
    const progress = getStatisticsProgress(collection);

    missingMetric.value.textContent = missing === null ? "—" : String(missing);

    const hasTarget = target !== null;
    const completed = hasTarget && progress >= 100;

    progressView.track.hidden = !hasTarget;

    progressView.fill.style.width = `${progress ?? 0}%`;

    progressView.fill.classList.toggle("completed", completed);
    progressView.percentage.classList.toggle("completed", completed);

    progressView.count.textContent = hasTarget ? `${owned} / ${target} Cards` : "No target defined";

    progressView.percentage.textContent = hasTarget ? `${progress.toFixed(1)}% Completed` : "—";

    progressView.track.setAttribute("aria-label", `${collection.name} completion`);

    if (hasTarget) {

        progressView.track.setAttribute("aria-valuenow", String(progress));

    } else {

        progressView.track.removeAttribute("aria-valuenow");

    }

}

// MARK: - Statistics Target Input Events

function initializeStatisticsTargetInput(collection, targetView, missingMetric, progressView) {

    let editing = false;

    // Validation

    function validateTarget() {

        const input = targetView.input;
        const value = input.value.trim();

        const valid = input.validity.valid && (value === "" || Number.isSafeInteger(input.valueAsNumber));

        targetView.error.hidden = valid;
        targetView.error.textContent = valid ? "" : "Enter a positive whole number.";

        input.setAttribute("aria-invalid", String(!valid));

        targetView.saveButton.disabled = !valid;

        return valid;

    }

    // Open Editor

    function openEditor() {

        if (editing) {
            return;
        }

        editing = true;

        targetView.input.value = getStatisticsTargetCards(collection) ?? "";

        targetView.display.hidden = true;
        targetView.editor.hidden = false;

        validateTarget();

        targetView.input.focus();
        targetView.input.select();

    }

    // Close Editor

    function closeEditor(save, restoreFocus = false) {

        if (!editing) {
            return;
        }

        if (save && !validateTarget()) {
            return;
        }

        if (save) {

            const value = targetView.input.value.trim();

            collection.targetCards = value === "" ? null : targetView.input.valueAsNumber;

            persistLibraryChanges({ updatedCollections: [collection] });

            updateStatisticsCollectionProgress(collection, missingMetric, progressView);

        }

        editing = false;

        targetView.value.textContent = String(getStatisticsTargetCards(collection) ?? "—");

        targetView.input.value = getStatisticsTargetCards(collection) ?? "";

        targetView.error.hidden = true;
        targetView.error.textContent = "";

        targetView.input.removeAttribute("aria-invalid");

        targetView.editor.hidden = true;
        targetView.display.hidden = false;

        if (restoreFocus) {

            targetView.editButton.focus({ preventScroll: true });

        }

    }

    // Edit Button

    targetView.editButton.addEventListener("click", () => {

        openEditor();

    });

    // Save Button

    targetView.saveButton.addEventListener("click", () => {

        closeEditor(true, true);

    });

    // Input Validation

    targetView.input.addEventListener("input", () => {

        validateTarget();

    });

    // Keyboard

    targetView.editor.addEventListener("keydown", event => {

        if (event.key === "Enter") {

            event.preventDefault();
            event.stopPropagation();

            closeEditor(true, true);

        }

        if (event.key === "Escape") {

            event.preventDefault();
            event.stopPropagation();

            closeEditor(false, true);

        }

    });

    // Outside Click

    targetView.editor.addEventListener("focusout", event => {

        if (event.relatedTarget !== null && targetView.editor.contains(event.relatedTarget)) {
            return;
        }

        closeEditor(true);

    });

}

// MARK: - Statistics Collection Card Creation

function createStatisticsCollectionCard(collection) {

    const element = createStatisticsElement("section", "statistics-collection-card");

    // Header

    const header = createStatisticsElement("div", "statistics-collection-header");

    const identity = createStatisticsElement("div", "statistics-collection-identity");

    const icon = document.createElement("span");

    icon.className = "statistics-collection-icon";

    icon.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>
        </svg>
    `;

    const name = createStatisticsElement("h3", "statistics-collection-name", collection.name);

    const totalValue = getStatisticsTotalValue([collection]);

    const value = createStatisticsElement("strong", "statistics-collection-value", formatStatisticsCurrency(totalValue));

    identity.appendChild(icon);
    identity.appendChild(name);

    header.appendChild(identity);
    header.appendChild(value);

    // Metrics

    const metrics = createStatisticsElement("div", "statistics-collection-metrics");

    const targetView = createStatisticsTargetInput(collection);

    const ownedCards = getStatisticsUniqueCards(collection);

    const ownedMetric = createStatisticsMetric("Owned Cards", ownedCards);
    const missingMetric = createStatisticsMetric("Missing Cards", "—");

    metrics.appendChild(targetView.element);
    metrics.appendChild(ownedMetric.element);
    metrics.appendChild(missingMetric.element);

    // Progress

    const progressView = createStatisticsProgress();

    updateStatisticsCollectionProgress(collection, missingMetric, progressView);

    initializeStatisticsTargetInput(collection, targetView, missingMetric, progressView);

    // Collection Card

    element.appendChild(header);
    element.appendChild(metrics);
    element.appendChild(progressView.element);

    return element;

}

// MARK: - Statistics Collection Filter

function updateStatisticsCollectionFilter() {

    const options = getCollectionOptions();

    updateFilterSelect(statisticsCollectionFilter, "All Collections", options);

    updateCustomDropdown(statisticsCollectionFilter);

}

// MARK: - Statistics Rendering

function renderStatistics() {

    updateStatisticsCollectionFilter();

    const items = getStatisticsCollections();

    statisticsContent.replaceChildren();

    const summary = createStatisticsSummary(items);

    statisticsContent.appendChild(summary);

    const heading = createStatisticsElement("h2", "statistics-section-title", "Collections");

    statisticsContent.appendChild(heading);

    const collectionContainer = createStatisticsElement("div", "statistics-collections");

    if (items.length === 0) {

        const empty = createStatisticsElement("div", "statistics-empty-state", "No collections yet.");

        collectionContainer.appendChild(empty);

    } else {

        items.forEach(collection => {

            const element = createStatisticsCollectionCard(collection);

            collectionContainer.appendChild(element);

        });

    }

    statisticsContent.appendChild(collectionContainer);

}

// MARK: - Statistics Initialization

function initializeStatistics() {

    statisticsPanel.id = "statisticsPanel";
    statisticsPanel.className = "statistics-panel";
    statisticsPanel.hidden = true;

    const toolbar = createStatisticsElement("div", "statistics-toolbar");

    const filterContainer = createStatisticsElement("div", "statistics-collection-filter");

    statisticsCollectionFilter.id = "statisticsCollectionFilter";

    statisticsCollectionFilter.setAttribute("aria-label", "Statistics collection");

    statisticsCollectionFilter.appendChild(createFilterOption("", "All Collections"));

    filterContainer.appendChild(statisticsCollectionFilter);

    toolbar.appendChild(filterContainer);

    statisticsContent.className = "statistics-content";

    statisticsPanel.appendChild(toolbar);
    statisticsPanel.appendChild(statisticsContent);

    libraryContent.appendChild(statisticsPanel);

    createCustomDropdown(statisticsCollectionFilter);

    statisticsCollectionFilter.addEventListener("change", () => {

        renderStatistics();

    });

}


// MARK: - Event Listeners - Sidebar Navigation

sidebarItems.forEach(item => {

    item.addEventListener("click", () => {
        selectSidebarItem(item);
    });

});

// MARK: - Event Listeners - Add Collection Button

addCollectionButton.addEventListener("click", () => {

    if (collectionForm.hidden) {

        openCollectionForm();

    } else {

        closeCollectionForm();

    }

});

// MARK: - Event Listeners - Delete Collection Button

deleteCollectionButton.addEventListener("click", () => {

    openDeleteCollectionDialog();

});

// MARK: - Event Listeners - Collection Submit

collectionForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = collectionNameInput.value.trim();

    if (name.length === 0) {
        return;
    }

    const exists = collections.some(collection => {
        return collection.name.toLowerCase() === name.toLowerCase();
    });

    if (exists) {

        collectionNameInput.setCustomValidity("This collection already exists.");
        collectionNameInput.reportValidity();

        return;

    }

    createCollection(name);

});

// MARK: - Event Listeners - Collection Input

collectionNameInput.addEventListener("input", () => {

    collectionNameInput.setCustomValidity("");

});

// MARK: - Event Listeners - Collection Escape

collectionNameInput.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        event.preventDefault();
        event.stopPropagation();

        closeCollectionForm();
        addCollectionButton.focus();

    }

});

// MARK: - Event Listeners - Collection Outside Click

document.addEventListener("click", event => {

    if (collectionForm.hidden) {
        return;
    }

    if (collectionForm.contains(event.target)) {
        return;
    }

    if (addCollectionButton.contains(event.target)) {
        return;
    }

    if (collectionNameInput.value.trim() === "") {

        closeCollectionForm();

        return;

    }

    collectionForm.requestSubmit();

});

// MARK: - Event Listeners - Grid View

gridViewButton.addEventListener("click", () => {

    setCardViewMode("grid");

});

// MARK: - Event Listeners - List View

listViewButton.addEventListener("click", () => {

    setCardViewMode("list");

});

// MARK: - Event Listeners - Card Selection

libraryContent.addEventListener("click", event => {

    if (confirmationDialog.open) {
        return;
    }

    const item = event.target.closest("[data-card-id]");

    if (item !== null && libraryContent.contains(item)) {

        const cardId = Number(item.dataset.cardId);
        const multiple = hasMultipleSelectionModifier(event);

        selectCard(cardId, multiple);

        return;

    }

    const editingActive = !cardInspector.hidden && cardInspectorMode === "edit";

    if (!editingActive) {

        clearCardSelection();

    }

});

// MARK: - Event Listeners - Card Double Click

libraryContent.addEventListener("dblclick", event => {

    if (!cardInspector.hidden || confirmationDialog.open) {
        return;
    }

    if (hasMultipleSelectionModifier(event)) {
        return;
    }

    const item = event.target.closest("[data-card-id]");

    if (item === null || !libraryContent.contains(item)) {
        return;
    }

    event.preventDefault();

    const cardId = Number(item.dataset.cardId);

    openEditCardInspector(cardId);

});

// MARK: - Event Listeners - Card Selection Keyboard

libraryContent.addEventListener("keydown", event => {

    if (confirmationDialog.open) {
        return;
    }

    const item = event.target.closest("[data-card-id]");

    if (item === null) {
        return;
    }

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        if (event.repeat) {
            return;
        }

        const cardId = Number(item.dataset.cardId);
        const multiple = hasMultipleSelectionModifier(event);

        selectCard(cardId, multiple);

    }

});

// MARK: - Event Listeners - Delete Card Button

deleteCardButton.addEventListener("click", () => {

    openDeleteCardDialog();

});

// MARK: - Event Listeners - Edit Card Button

editCardButton.addEventListener("click", () => {

    if (editCardButton.disabled) {
        return;
    }

    openEditCardInspector();

});

// MARK: - Event Listeners - Confirmation Cancel

confirmationCancelButton.addEventListener("click", () => {

    closeConfirmationDialog();

});

// MARK: - Event Listeners - Confirmation Action

confirmationActionButton.addEventListener("click", () => {

    confirmDialogAction();

});

// MARK: - Event Listeners - Confirmation Escape

confirmationDialog.addEventListener("cancel", event => {

    event.preventDefault();

    closeConfirmationDialog();

});

// MARK: - Event Listeners - Filter Button

filterButton.addEventListener("click", () => {

    toggleFilterPopover();

});

// MARK: - Event Listeners - Filter Fields

filterFields.forEach(field => {

    field.addEventListener("change", () => {
        updateLibraryView();
    });

});

// MARK: - Event Listeners - Reset Filters

resetFiltersButton.addEventListener("click", () => {

    resetFilters();

});

// MARK: - Event Listeners - Dropdown Outside Click

document.addEventListener("click", event => {

    if (activeDropdown === null) {
        return;
    }

    const eventPath = event.composedPath();

    const insideTrigger = eventPath.includes(activeDropdown.trigger);
    const insideDropdown = eventPath.includes(floatingDropdownMenu);

    if (!insideTrigger && !insideDropdown) {

        closeFloatingDropdown();

    }

});

// MARK: - Event Listeners - Dropdown Scroll

document.addEventListener("scroll", event => {

    if (activeDropdown === null) {
        return;
    }

    if (event.target === floatingDropdownMenu) {
        return;
    }

    positionFloatingDropdown();

}, true);

// MARK: - Event Listeners - Dropdown Resize

window.addEventListener("resize", () => {

    positionFloatingDropdown();

});

// MARK: - Event Listeners - Filter Outside Click

document.addEventListener("click", event => {

    if (filterPopover.hidden) {
        return;
    }

    const eventPath = event.composedPath();

    const insideFilter = eventPath.includes(filterContainer);
    const insideDropdown = eventPath.includes(floatingDropdownMenu);

    if (!insideFilter && !insideDropdown) {

        closeFilterPopover();

    }

});

// MARK: - Event Listeners - Escape Navigation

document.addEventListener("keydown", event => {

    if (event.key !== "Escape" || event.defaultPrevented) {
        return;
    }

    if (confirmationDialog.open) {
        return;
    }

    if (!exportPopover.hidden) {

        event.preventDefault();
        closeExportPopover(true);

        return;

    }

    if (activeDropdown !== null) {

        event.preventDefault();

        closeFloatingDropdown(true);

        return;

    }

    if (!filterPopover.hidden) {

        event.preventDefault();

        closeFilterPopover();
        filterButton.focus();

        return;

    }

    if (!cardInspector.hidden) {

        event.preventDefault();

        closeCardInspector();

        return;

    }

    if (selectedCardIds.size > 0) {

        event.preventDefault();

        clearCardSelection();

    }

});

// MARK: - Event Listeners - Card Search

searchInput.addEventListener("input", () => {

    updateLibraryView();

});

// MARK: - Event Listeners - Sort Property

sortBy.addEventListener("change", () => {

    updateLibraryView();

});

// MARK: - Event Listeners - Sort Ascending

sortAscendingButton.addEventListener("click", () => {

    setSortDirection("asc");

});

// MARK: - Event Listeners - Sort Descending

sortDescendingButton.addEventListener("click", () => {

    setSortDirection("desc");

});

// MARK: - Event Listeners - Add Card

addCardButton.addEventListener("click", () => {

    openCardInspector();

});

// MARK: - Event Listeners - Close Inspector

closeInspectorButton.addEventListener("click", () => {

    closeCardInspector();

});

// MARK: - Event Listeners - Cancel Card

cancelCardButton.addEventListener("click", () => {

    closeCardInspector();

});

// MARK: - Event Listeners - Save Card

saveCardButton.addEventListener("click", () => {

    saveCard();

});

// MARK: - Event Listeners - Card Form

cardForm.addEventListener("submit", event => {

    event.preventDefault();

    saveCard();

});

// MARK: - Event Listeners - Card Form Input

cardForm.addEventListener("input", () => {

    clearCardValidationMessage();

});

// MARK: - Event Listeners - Card Form Change

cardForm.addEventListener("change", () => {

    clearCardValidationMessage();

});

// MARK: - Event Listeners - Front Image

frontImageButton.addEventListener("click", () => {

    setCardImageSide("front");

});

// MARK: - Event Listeners - Back Image

backImageButton.addEventListener("click", () => {

    setCardImageSide("back");

});

// MARK: - Event Listeners - Card Image Browser

cardImageUpload.addEventListener("click", () => {

    openCardImageBrowser();

});

// MARK: - Event Listeners - Card Image Keyboard

cardImageUpload.addEventListener("keydown", event => {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        openCardImageBrowser();

    }

});

// MARK: - Event Listeners - Card Image File Input

cardImageFileInput.addEventListener("change", () => {

    const file = cardImageFileInput.files[0];
    const side = pendingImageSide;

    cardImageFileInput.value = "";

    if (file) {

        loadCardImage(file, side);

    }

});

// MARK: - Event Listeners - Card Image Replace

replaceCardImageButton.addEventListener("click", () => {

    openCardImageBrowser();

});

// MARK: - Event Listeners - Card Image Remove

removeCardImageButton.addEventListener("click", () => {

    removeCardImage();

});

// MARK: - Event Listeners - Card Image Drag Enter

cardImageUpload.addEventListener("dragenter", event => {

    if (!containsDraggedFiles(event)) {
        return;
    }

    event.preventDefault();

    cardImageUpload.classList.add("drag-active");

});

// MARK: - Event Listeners - Card Image Drag Over

cardImageUpload.addEventListener("dragover", event => {

    if (!containsDraggedFiles(event)) {
        return;
    }

    event.preventDefault();

    event.dataTransfer.dropEffect = "copy";

    cardImageUpload.classList.add("drag-active");

});

// MARK: - Event Listeners - Card Image Drag Leave

cardImageUpload.addEventListener("dragleave", event => {

    if (event.relatedTarget instanceof Node && cardImageUpload.contains(event.relatedTarget)) {
        return;
    }

    cardImageUpload.classList.remove("drag-active");

});

// MARK: - Event Listeners - Card Image Drop

cardImageUpload.addEventListener("drop", event => {

    handleCardImageDrop(event);

});

// MARK: - Event Listeners - Document File Drag Protection

document.addEventListener("dragover", event => {

    if (!cardInspector.hidden && containsDraggedFiles(event)) {

        event.preventDefault();

    }

});

// MARK: - Event Listeners - Document File Drop Protection

document.addEventListener("drop", event => {

    if (!cardInspector.hidden && containsDraggedFiles(event)) {

        event.preventDefault();

        cardImageUpload.classList.remove("drag-active");

    }

});

// MARK: - Event Listeners - Grading Company

cardGradingCompanyInput.addEventListener("change", () => {

    updateCardGradingControls();

});

// MARK: - Storage Database Open

function openLibraryDatabase() {

    return new Promise((resolve, reject) => {

        if (!window.indexedDB) {
            reject(new Error("IndexedDB is unavailable."));
            return;
        }

        const request = indexedDB.open(libraryDatabaseName, libraryDatabaseVersion);

        request.onupgradeneeded = () => {

            const database = request.result;

            if (!database.objectStoreNames.contains("collections")) {
                database.createObjectStore("collections", { keyPath: "id" });
            }

            if (!database.objectStoreNames.contains("cards")) {
                database.createObjectStore("cards", { keyPath: "id" });
            }

            if (!database.objectStoreNames.contains("settings")) {
                database.createObjectStore("settings", { keyPath: "id" });
            }

        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);

        request.onblocked = () => {
            window.alert("Close other Digital Card Library tabs to finish opening local storage.");
        };

    });

}

// MARK: - Storage Library Read

function readLibraryStorage(database) {

    return new Promise((resolve, reject) => {

        const transaction = database.transaction(["collections", "cards", "settings"], "readonly");

        const collectionRequest = transaction.objectStore("collections").getAll();
        const cardRequest = transaction.objectStore("cards").getAll();
        const settingsRequest = transaction.objectStore("settings").get("library");

        transaction.oncomplete = () => {

            resolve({
                collections: collectionRequest.result,
                cards: cardRequest.result,
                settings: settingsRequest.result
            });

        };

        transaction.onabort = () => reject(transaction.error || new Error("Unable to read local storage."));

    });

}

// MARK: - Storage ID Restoration

function restoreNextStorageId(records, storedId) {

    const maximumId = records.reduce((maximum, record) => Math.max(maximum, record.id), 0);
    const nextId = Number.isSafeInteger(storedId) ? Math.max(storedId, maximumId + 1) : maximumId + 1;

    if (!Number.isSafeInteger(nextId) || nextId < 1) {
        throw new Error("Invalid stored identifier.");
    }

    return nextId;

}

// MARK: - Storage Library Restoration

function restoreLibraryStorage(data) {

    const restoredCollections = new Map();

    for (const record of data.collections) {

        if (!Number.isSafeInteger(record.id) || record.id < 1 || typeof record.name !== "string") {
            throw new Error("Invalid stored collection.");
        }

        restoredCollections.set(record.id, {
            id: record.id,
            name: record.name,
            targetCards: record.targetCards ?? null,
            cards: []
        });

    }

    for (const record of data.cards) {

        const collection = restoredCollections.get(record.collectionId);

        if (!collection || !record.card || record.card.id !== record.id || !Number.isSafeInteger(record.id) || record.id < 1) {
            throw new Error("Invalid stored card.");
        }

        collection.cards.push(record.card);

    }

    nextCollectionId = restoreNextStorageId(data.collections, data.settings?.nextCollectionId);
    nextCardId = restoreNextStorageId(data.cards, data.settings?.nextCardId);

    collections.push(...restoredCollections.values());

    for (const collection of collections) {

        createCollectionSidebarItem(collection);

    }

}

// MARK: - Storage Error Handling

function reportStorageWriteError(error) {

    console.error("Digital Card Library storage write failed:", error);

    if (storageWarningShown) {
        return;
    }

    storageWarningShown = true;

    window.alert("Your latest changes could not be saved to local storage. Keep this tab open. Check available browser storage and make another change to retry saving. Do not reload or close the tab while changes are unsaved.");

}

// MARK: - Storage Pending Changes

function persistLibraryChanges({ updatedCollections = [], updatedCards = [], deletedCollectionIds = [], deletedCardIds = [] } = {}) {

    for (const collection of updatedCollections) {

        pendingCollectionRecords.set(collection.id, {
            id: collection.id,
            name: collection.name,
            targetCards: collection.targetCards ?? null
        });

    }

    for (const entry of updatedCards) {

        pendingCardRecords.set(entry.card.id, {
            id: entry.card.id,
            collectionId: entry.collection.id,
            card: { ...entry.card }
        });

    }

    for (const collectionId of deletedCollectionIds) {
        pendingCollectionRecords.set(collectionId, null);
    }

    for (const cardId of deletedCardIds) {
        pendingCardRecords.set(cardId, null);
    }

    flushLibraryStorage();

}

// MARK: - Storage Record Writes

function writeStorageRecords(store, records) {

    for (const [id, record] of records) {

        if (record === null) {
            store.delete(id);
        } else {
            store.put(record);
        }

    }

}

// MARK: - Storage Failed Batch Restoration

function restorePendingStorageRecords(pendingRecords, failedRecords) {

    for (const [id, record] of failedRecords) {

        if (!pendingRecords.has(id)) {
            pendingRecords.set(id, record);
        }

    }

}

// MARK: - Storage Transaction

function flushLibraryStorage() {

    if (storageTransactionActive || pendingCollectionRecords.size + pendingCardRecords.size === 0) {
        return;
    }

    if (libraryDatabase === null) {
        reportStorageWriteError(new Error("Local database is closed."));
        return;
    }

    const collectionRecords = new Map(pendingCollectionRecords);
    const cardRecords = new Map(pendingCardRecords);

    let transaction;

    try {

        transaction = libraryDatabase.transaction(["collections", "cards", "settings"], "readwrite");

    } catch (error) {

        reportStorageWriteError(error);
        return;

    }

    storageTransactionActive = true;

    pendingCollectionRecords.clear();
    pendingCardRecords.clear();

    transaction.oncomplete = () => {

        storageTransactionActive = false;
        storageWarningShown = false;

        flushLibraryStorage();

    };

    transaction.onabort = () => {

        storageTransactionActive = false;

        restorePendingStorageRecords(pendingCollectionRecords, collectionRecords);
        restorePendingStorageRecords(pendingCardRecords, cardRecords);

        reportStorageWriteError(transaction.error || new Error("Storage transaction aborted."));

    };

    try {

        writeStorageRecords(transaction.objectStore("collections"), collectionRecords);
        writeStorageRecords(transaction.objectStore("cards"), cardRecords);

        transaction.objectStore("settings").put({
            id: "library",
            nextCollectionId: nextCollectionId,
            nextCardId: nextCardId
        });

    } catch (error) {

        transaction.abort();
        console.error("Digital Card Library storage transaction:", error);

    }

}

// MARK: - Storage Initialization

async function initializeLibraryStorage() {

    try {

        libraryDatabase = await openLibraryDatabase();

        libraryDatabase.onversionchange = () => {

            libraryDatabase.close();
            libraryDatabase = null;

            window.alert("Local storage has changed in another tab. Reload Digital Card Library before making more changes.");
            document.body.inert = true;

        };

        const data = await readLibraryStorage(libraryDatabase);

        restoreLibraryStorage(data);

        updateLibraryView();
        updateCollectionActions();

        document.body.inert = false;

    } catch (error) {

        console.error("Digital Card Library storage initialization failed:", error);

        if (libraryDatabase !== null) {
            libraryDatabase.close();
            libraryDatabase = null;
        }

        window.alert("Unable to load Digital Card Library from local storage. Editing is disabled to protect your saved data. Check browser storage permissions and reload the page.");

    }

}

// MARK: - Event Listeners - Storage Unload Protection

window.addEventListener("beforeunload", event => {

    if (storageTransactionActive || pendingCollectionRecords.size > 0 || pendingCardRecords.size > 0) {

        event.preventDefault();
        event.returnValue = "";

    }

});

// MARK: - Initialization

document.body.inert = true;

initializeCustomDropdowns();
initializeCardImageManagement();
initializeCardValidation();
initializeCardActions();
initializeStatistics();
initializeExportSystem();
initializeBackupControls();

updateLibraryView();
updateCollectionActions();
updateCardViewControls();
updateSortDirectionControls();
updateCardImageControls();
updateCardGradingControls();
updateCardInspectorModeControls();
updateCardSelectionControls();

initializeLibraryStorage();
