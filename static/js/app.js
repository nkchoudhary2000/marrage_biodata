// app.js - Main Application State and Logic

// Built-in Templates Library
const BUILTIN_TEMPLATES = [
    {
        id: 'theme-marigold',
        name: 'Royal Marigold',
        tag: 'without-photo',
        desc: 'Traditional crimson and gold marigold design.',
        className: 'theme-marigold',
        fontClass: 'font-playfair',
        accentClass: 'theme-marigold',
        isBuiltin: true
    },
    {
        id: 'theme-marigold-photo',
        name: 'Royal Marigold (Photo)',
        tag: 'with-photo',
        desc: 'Traditional marigold design with photo framing.',
        className: 'theme-marigold',
        fontClass: 'font-playfair',
        accentClass: 'theme-marigold',
        isBuiltin: true
    },
    {
        id: 'theme-navy',
        name: 'Sleek Navy Gold',
        tag: 'without-photo',
        desc: 'Elegant navy blue border with premium gold accents.',
        className: 'theme-navy',
        fontClass: 'font-cinzel',
        accentClass: 'theme-navy',
        isBuiltin: true
    },
    {
        id: 'theme-navy-photo',
        name: 'Sleek Navy Gold (Photo)',
        tag: 'with-photo',
        desc: 'Elegant navy layout with photo framing.',
        className: 'theme-navy',
        fontClass: 'font-cinzel',
        accentClass: 'theme-navy',
        isBuiltin: true
    },
    {
        id: 'theme-emerald',
        name: 'Golden Crescent',
        tag: 'without-photo',
        desc: 'Emerald green base with traditional geometric patterns.',
        className: 'theme-emerald',
        fontClass: 'font-noto',
        accentClass: 'theme-emerald',
        isBuiltin: true
    },
    {
        id: 'theme-emerald-photo',
        name: 'Golden Crescent (Photo)',
        tag: 'with-photo',
        desc: 'Emerald layout with photo framing.',
        className: 'theme-emerald',
        fontClass: 'font-noto',
        accentClass: 'theme-emerald',
        isBuiltin: true
    },
    {
        id: 'theme-rose',
        name: 'Floral Watercolor',
        tag: 'without-photo',
        desc: 'Pastel rose watercolor floral accents.',
        className: 'theme-rose',
        fontClass: 'font-playfair',
        accentClass: 'theme-rose',
        isBuiltin: true
    },
    {
        id: 'theme-rose-photo',
        name: 'Floral Watercolor (Photo)',
        tag: 'with-photo',
        desc: 'Rose watercolor with clean photo placement.',
        className: 'theme-rose',
        fontClass: 'font-playfair',
        accentClass: 'theme-rose',
        isBuiltin: true
    },
    {
        id: 'theme-crimson',
        name: 'Crimson Mandala',
        tag: 'without-photo',
        desc: 'Rich red background with traditional mandala dividers.',
        className: 'theme-crimson',
        fontClass: 'font-playfair',
        accentClass: 'theme-crimson',
        isBuiltin: true
    },
    {
        id: 'theme-crimson-photo',
        name: 'Crimson Mandala (Photo)',
        tag: 'with-photo',
        desc: 'Crimson mandala layout with photo framing.',
        className: 'theme-crimson',
        fontClass: 'font-playfair',
        accentClass: 'theme-crimson',
        isBuiltin: true
    }
];

// Religion Headings map
const RELIGION_HEADINGS = {
    'Hindu': '॥ श्री गणेशाय नमः ॥',
    'Muslim': 'بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ',
    'Sikh': 'ੴ वाहेगुरु जी की फतेह',
    'Christian': 'God Bless Our Union',
    'Jain': '॥ णमोकार मंत्र ॥',
    'General': 'MARRIAGE BIODATA'
};

// Application State
let appState = {
    selectedTemplate: 'theme-marigold',
    selectedFont: 'font-playfair',
    selectedColor: 'theme-marigold',
    religion: 'Hindu',
    photoBase64: null,
    fields: {},
    customFields: [],
    customTemplates: [], // Loaded from localstorage
    galleryFilter: 'all'
};

// DOM Elements cache
const els = {
    form: document.getElementById('biodata-form'),
    religionSelect: document.getElementById('religion-select'),
    fontSelect: document.getElementById('font-select'),
    colorSelect: document.getElementById('color-select'),
    photoInput: document.getElementById('candidate-photo'),
    photoPreviewContainer: document.getElementById('photo-preview-container'),
    photoPreviewImg: document.getElementById('photo-preview-img'),
    btnRemovePhoto: document.getElementById('btn-remove-photo'),
    canvasPhotoHolder: document.getElementById('canvas-photo-holder'),
    canvasPhotoImg: document.getElementById('canvas-photo-img'),
    
    // Custom Background Elements
    customBgFile: document.getElementById('custom-bg-file'),
    btnUploadBg: document.getElementById('btn-upload-bg'),
    
    // Custom Fields
    newFieldLabel: document.getElementById('new-field-label'),
    newFieldValue: document.getElementById('new-field-value'),
    btnAddCustomField: document.getElementById('btn-add-custom-field'),
    customFieldsContainer: document.getElementById('custom-fields-container'),
    
    // Canvas & Preview elements
    canvas: document.getElementById('biodata-canvas'),
    printContainer: document.getElementById('biodata-print-container'),
    canvasContentArea: document.getElementById('canvas-content-area'),
    templateBadge: document.getElementById('template-badge'),
    
    // Canvas sub-fields
    cfieldsPersonal: document.getElementById('cfields-personal'),
    cfieldsHoroscope: document.getElementById('cfields-horoscope'),
    cfieldsEduProf: document.getElementById('cfields-edu-prof'),
    cfieldsFamily: document.getElementById('cfields-family'),
    cfieldsContact: document.getElementById('cfields-contact'),
    cvalExpectations: document.getElementById('cval-expectations'),
    cfieldsCustom: document.getElementById('cfields-custom'),
    
    // Sections in Canvas
    csecPersonal: document.getElementById('csec-personal'),
    csecHoroscope: document.getElementById('csec-horoscope'),
    csecEduProf: document.getElementById('csec-edu-prof'),
    csecFamily: document.getElementById('csec-family'),
    csecContact: document.getElementById('csec-contact'),
    csecExpectations: document.getElementById('csec-expectations'),
    csecCustom: document.getElementById('csec-custom'),
    
    // Modal Elements
    galleryModal: document.getElementById('gallery-modal'),
    btnGallery: document.getElementById('btn-gallery'),
    btnCloseGallery: document.getElementById('btn-close-gallery'),
    galleryGrid: document.getElementById('gallery-grid'),
    galleryTabs: document.querySelectorAll('.gallery-tab'),
    
    // Actions
    btnDownloadPdf: document.getElementById('btn-download-pdf'),
    btnDownloadPng: document.getElementById('btn-download-png'),
    btnDarkMode: document.getElementById('btn-dark-mode')
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    loadCustomTemplates();
    setupEventListeners();
    setupCollapsibleSections();
    syncFormToState();
    renderGallery();
    updatePreview();
});

// Load templates uploaded by user from LocalStorage
function loadCustomTemplates() {
    try {
        const stored = localStorage.getItem('custom_templates');
        if (stored) {
            appState.customTemplates = JSON.parse(stored);
        }
    } catch (e) {
        console.error("Failed to load custom templates", e);
    }
}

// Save custom template to LocalStorage
function saveCustomTemplate(template) {
    appState.customTemplates.push(template);
    try {
        localStorage.setItem('custom_templates', JSON.stringify(appState.customTemplates));
    } catch (e) {
        alert("Failed to save custom template locally due to browser storage limits.");
    }
}

// Collapsible Fieldsets
function setupCollapsibleSections() {
    document.querySelectorAll('.section-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const parent = trigger.parentElement;
            parent.classList.toggle('expanded');
        });
    });
}

// Setup all DOM events
function setupEventListeners() {
    // Dynamic binding to input fields
    document.querySelectorAll('.bind-val').forEach(input => {
        input.addEventListener('input', () => {
            appState.fields[input.id] = input.value;
            updatePreview();
        });
        input.addEventListener('change', () => {
            appState.fields[input.id] = input.value;
            updatePreview();
        });
    });

    // Handle Religion Change
    els.religionSelect.addEventListener('change', (e) => {
        appState.religion = e.target.value;
        
        // Show/hide religion specific inputs
        document.querySelectorAll('.religion-fields').forEach(div => {
            if (div.getAttribute('id-religion') === appState.religion) {
                div.classList.remove('hidden');
            } else {
                div.classList.add('hidden');
            }
        });
        
        // Render & update preview
        updatePreview();
    });

    // Font select change
    els.fontSelect.addEventListener('change', (e) => {
        appState.selectedFont = e.target.value;
        updatePreviewStyles();
    });

    // Color select change
    els.colorSelect.addEventListener('change', (e) => {
        appState.selectedColor = e.target.value;
        updatePreviewStyles();
    });

    // Photo input handling
    els.photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                appState.photoBase64 = event.target.result;
                
                // Show preview in editor
                els.photoPreviewImg.src = appState.photoBase64;
                els.photoPreviewContainer.classList.remove('hidden');
                
                // If a template was active that doesn't support photo, switch it
                const activeTemp = getActiveTemplate();
                if (activeTemp && activeTemp.tag === 'without-photo') {
                    // Try to find matching photo template
                    const match = getTemplates().find(t => t.className === activeTemp.className && t.tag === 'with-photo');
                    if (match) {
                        appState.selectedTemplate = match.id;
                    }
                }
                
                // Auto filter gallery when it opens
                renderGallery();
                updatePreview();
            };
            reader.readAsDataURL(file);
        }
    });

    // Remove photo
    els.btnRemovePhoto.addEventListener('click', () => {
        appState.photoBase64 = null;
        els.photoInput.value = '';
        els.photoPreviewContainer.classList.add('hidden');
        
        // Switch to text-only template if supported
        const activeTemp = getActiveTemplate();
        if (activeTemp && activeTemp.tag === 'with-photo') {
            const match = getTemplates().find(t => t.className === activeTemp.className && t.tag === 'without-photo');
            if (match) {
                appState.selectedTemplate = match.id;
            }
        }
        
        renderGallery();
        updatePreview();
    });

    // Custom Background Uploader
    els.btnUploadBg.addEventListener('click', () => {
        const file = els.customBgFile.files[0];
        if (!file) {
            alert("Please select a background image file first.");
            return;
        }
        
        const type = document.querySelector('input[name="custom-bg-type"]:checked').value;
        const reader = new FileReader();
        
        reader.onload = (e) => {
            const base64Data = e.target.result;
            const newTemplate = {
                id: 'custom-' + Date.now(),
                name: 'Custom Template ' + (appState.customTemplates.length + 1),
                tag: type,
                desc: 'User uploaded custom background.',
                backgroundImage: base64Data,
                isCustom: true
            };
            
            saveCustomTemplate(newTemplate);
            renderGallery();
            els.customBgFile.value = '';
            alert("Custom template successfully added to your gallery!");
        };
        
        reader.readAsDataURL(file);
    });

    // Custom Fields management
    els.btnAddCustomField.addEventListener('click', () => {
        const label = els.newFieldLabel.value.trim();
        const value = els.newFieldValue.value.trim();
        
        if (!label || !value) {
            alert("Please fill in both the field label and value.");
            return;
        }
        
        const newField = {
            id: 'custom-field-' + Date.now(),
            label: label,
            value: value
        };
        
        appState.customFields.push(newField);
        els.newFieldLabel.value = '';
        els.newFieldValue.value = '';
        
        renderCustomFieldsEditor();
        updatePreview();
    });

    // Gallery Modal Toggles
    els.btnGallery.addEventListener('click', () => {
        // Auto filter gallery tab to match photo state if uploaded
        if (appState.photoBase64) {
            appState.galleryFilter = 'with-photo';
            setActiveGalleryTab('with-photo');
        } else {
            appState.galleryFilter = 'all';
            setActiveGalleryTab('all');
        }
        renderGallery();
        els.galleryModal.classList.remove('hidden');
    });

    els.btnCloseGallery.addEventListener('click', () => {
        els.galleryModal.classList.add('hidden');
    });

    // Close modal on click outside content
    els.galleryModal.addEventListener('click', (e) => {
        if (e.target === els.galleryModal) {
            els.galleryModal.classList.add('hidden');
        }
    });

    // Gallery Filter Tabs
    els.galleryTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            els.galleryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            appState.galleryFilter = tab.getAttribute('data-filter');
            renderGallery();
        });
    });

    // Dark Mode UI Toggle
    els.btnDarkMode.addEventListener('click', () => {
        document.body.classList.toggle('theme-dark');
        document.body.classList.toggle('theme-light');
        const isDark = document.body.classList.contains('theme-dark');
        els.btnDarkMode.innerHTML = isDark ? '<i data-lucide="sun"></i> Toggle Theme' : '<i data-lucide="moon"></i> Toggle Theme';
        lucide.createIcons();
    });

    // Download PDF (via Native Print)
    els.btnDownloadPdf.addEventListener('click', () => {
        const printFrame = document.getElementById('print-frame');
        printFrame.innerHTML = ''; // Clear previous
        
        // Clone the A4 container exactly
        const clone = els.printContainer.cloneNode(true);
        // Make sure canvas fits A4 dimensions correctly
        clone.style.transform = 'none';
        clone.style.margin = '0';
        clone.style.width = '100%';
        clone.style.height = '100%';
        
        printFrame.appendChild(clone);
        
        // Trigger browser print
        window.print();
    });

    // Download PNG (via html2canvas)
    els.btnDownloadPng.addEventListener('click', () => {
        const originalTransform = els.printContainer.style.transform;
        
        // Temporarily reset transformation for pixel-perfect screenshot rendering
        els.printContainer.style.transform = 'none';
        els.printContainer.style.margin = '0';
        
        const options = {
            scale: 2, // High resolution output
            useCORS: true, // Fix potential cross-origin photo issue
            allowTaint: true,
            backgroundColor: '#ffffff'
        };
        
        // Render to canvas
        html2canvas(els.printContainer, options).then(canvas => {
            // Restore transformation
            els.printContainer.style.transform = originalTransform;
            
            // Create download link
            const link = document.createElement('a');
            link.download = `marriage-biodata-${appState.fields['field-fullName'] || 'template'}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
        }).catch(err => {
            console.error("Screenshot failed", err);
            alert("Error exporting PNG image. Please try downloading PDF instead.");
            els.printContainer.style.transform = originalTransform;
        });
    });
}

// Set active tab styling
function setActiveGalleryTab(filter) {
    els.galleryTabs.forEach(t => {
        if (t.getAttribute('data-filter') === filter) {
            t.classList.add('active');
        } else {
            t.classList.remove('active');
        }
    });
}

// Sync all form inputs to the appState on startup
function syncFormToState() {
    document.querySelectorAll('.bind-val').forEach(input => {
        appState.fields[input.id] = input.value;
    });
}

// Get all templates (built-in + custom)
function getTemplates() {
    return [...BUILTIN_TEMPLATES, ...appState.customTemplates];
}

// Get currently active template metadata
function getActiveTemplate() {
    return getTemplates().find(t => t.id === appState.selectedTemplate) || BUILTIN_TEMPLATES[0];
}

// Render dynamic lists of templates in gallery modal
function renderGallery() {
    els.galleryGrid.innerHTML = '';
    
    let filtered = getTemplates();
    if (appState.galleryFilter !== 'all') {
        filtered = filtered.filter(t => t.tag === appState.galleryFilter);
    }
    
    if (filtered.length === 0) {
        els.galleryGrid.innerHTML = '<div class="no-templates">No templates matching filter. Upload one below or adjust tags!</div>';
        return;
    }
    
    filtered.forEach(temp => {
        const card = document.createElement('div');
        card.className = `gallery-item ${appState.selectedTemplate === temp.id ? 'active' : ''}`;
        
        // Setup visual block
        let previewHtml = '';
        if (temp.isCustom) {
            previewHtml = `<div class="item-preview-thumb" style="background-image: url('${temp.backgroundImage}')"></div>`;
        } else {
            // Builtin templates visual placeholders styled as mini badges
            previewHtml = `
                <div class="item-preview-thumb">
                    <div class="item-preview-placeholder">
                        <i data-lucide="layout"></i>
                        <span>${temp.name}</span>
                    </div>
                </div>
            `;
        }
        
        card.innerHTML = `
            ${previewHtml}
            <div class="item-tags">
                <span class="item-tag ${temp.tag === 'with-photo' ? 'tag-photo' : 'tag-nophoto'}">${temp.tag === 'with-photo' ? 'Photo' : 'Text Only'}</span>
                ${temp.isCustom ? '<span class="item-tag tag-custom">Custom</span>' : ''}
            </div>
            <div class="item-details">
                <div class="item-title">${temp.name}</div>
                <div class="item-desc">${temp.desc}</div>
            </div>
        `;
        
        card.addEventListener('click', () => {
            selectTemplate(temp);
        });
        
        els.galleryGrid.appendChild(card);
    });
    
    lucide.createIcons({ attrs: { class: 'lucide' } });
}

// Change current template selection
function selectTemplate(template) {
    appState.selectedTemplate = template.id;
    els.templateBadge.textContent = `Template: ${template.name}`;
    
    // Apply default font/styling associated with template if custom is not set
    if (!template.isCustom) {
        appState.selectedFont = template.fontClass || appState.selectedFont;
        appState.selectedColor = template.accentClass || appState.selectedColor;
        els.fontSelect.value = appState.selectedFont;
        els.colorSelect.value = appState.selectedColor;
    }
    
    els.galleryModal.classList.add('hidden');
    updatePreview();
}

// Render the custom fields configuration inside the editor panel
function renderCustomFieldsEditor() {
    els.customFieldsContainer.innerHTML = '';
    
    appState.customFields.forEach(field => {
        const item = document.createElement('div');
        item.className = 'custom-field-item';
        item.innerHTML = `
            <label>${field.label}</label>
            <span>${field.value}</span>
            <button type="button" class="btn-delete-field" data-id="${field.id}"><i data-lucide="trash-2"></i></button>
        `;
        
        item.querySelector('.btn-delete-field').addEventListener('click', () => {
            appState.customFields = appState.customFields.filter(f => f.id !== field.id);
            renderCustomFieldsEditor();
            updatePreview();
        });
        
        els.customFieldsContainer.appendChild(item);
    });
    
    lucide.createIcons();
}

// Apply Selected Font and Color Accent rules to preview
function updatePreviewStyles() {
    // Reset Font and Color classes on target
    els.printContainer.className = 'a4-page-container';
    
    const activeTemp = getActiveTemplate();
    
    // Check if custom template background is loaded
    if (activeTemp.isCustom) {
        els.canvas.style.backgroundImage = `url('${activeTemp.backgroundImage}')`;
        els.canvas.style.backgroundSize = 'cover';
        els.canvas.style.backgroundPosition = 'center';
    } else {
        els.canvas.style.backgroundImage = 'none';
        // Add template class (e.g. theme-marigold, theme-navy)
        els.printContainer.classList.add(activeTemp.className);
    }
    
    // Apply Typography
    els.printContainer.classList.add(appState.selectedFont);
    
    // Apply Accent color palette
    els.printContainer.classList.add(appState.selectedColor);
}

// Main function to synchronize State data and build preview elements
function updatePreview() {
    // Update structural styles first
    updatePreviewStyles();
    
    // 1. Render Heading based on religion
    const headingEl = els.canvas.querySelector('.main-heading');
    headingEl.textContent = RELIGION_HEADINGS[appState.religion] || 'MARRIAGE BIODATA';
    
    // 2. Render Photo
    if (appState.photoBase64) {
        els.canvasPhotoImg.src = appState.photoBase64;
        els.canvasPhotoHolder.classList.remove('hidden');
    } else {
        els.canvasPhotoImg.src = '';
        els.canvasPhotoHolder.classList.add('hidden');
    }
    
    // 3. Render Fields inside specific sections
    renderSection('Personal Details', els.cfieldsPersonal, els.csecPersonal, getPersonalFieldsList());
    renderSection('Horoscope & Astrology', els.cfieldsHoroscope, els.csecHoroscope, getHoroscopeFieldsList());
    renderSection('Education & Career', els.cfieldsEduProf, els.csecEduProf, getEduProfFieldsList());
    renderSection('Family Details', els.cfieldsFamily, els.csecFamily, getFamilyFieldsList());
    renderSection('Contact Details', els.cfieldsContact, els.csecContact, getContactFieldsList());
    
    // Expectations (Paragraph layout)
    const expectationsVal = appState.fields['field-expectations'] || '';
    if (expectationsVal.trim()) {
        els.cvalExpectations.textContent = expectationsVal;
        els.csecExpectations.classList.remove('hidden');
    } else {
        els.csecExpectations.classList.add('hidden');
    }
    
    // Custom Fields (Appended in their own block)
    if (appState.customFields.length > 0) {
        els.cfieldsCustom.innerHTML = '';
        appState.customFields.forEach(field => {
            const row = document.createElement('div');
            row.className = 'canvas-row full-width';
            row.innerHTML = `
                <span class="canvas-label">${field.label}</span>
                <span class="canvas-separator">:</span>
                <span class="canvas-value">${field.value}</span>
            `;
            els.cfieldsCustom.appendChild(row);
        });
        els.csecCustom.classList.remove('hidden');
    } else {
        els.csecCustom.classList.add('hidden');
    }
}

// Render dynamic fields within a specific section, hiding if empty
function renderSection(sectionTitle, container, sectionWrapper, fieldsConfig) {
    container.innerHTML = '';
    let renderedCount = 0;
    
    fieldsConfig.forEach(cfg => {
        const val = appState.fields[cfg.id];
        
        // Hide Caste if checkbox is checked
        if (cfg.id === 'field-caste' && document.getElementById('field-hideCaste').checked) {
            return;
        }
        
        // Check if value is valid (non-blank)
        if (val && val.trim() !== '') {
            let displayVal = val;
            
            // Format dates/times nicely
            if (cfg.type === 'date') {
                displayVal = formatDate(val);
            } else if (cfg.type === 'time') {
                displayVal = formatTime(val);
            }
            
            const row = document.createElement('div');
            row.className = `canvas-row ${cfg.fullWidth ? 'full-width' : ''}`;
            row.innerHTML = `
                <span class="canvas-label">${cfg.label}</span>
                <span class="canvas-separator">:</span>
                <span class="canvas-value">${displayVal}</span>
            `;
            container.appendChild(row);
            renderedCount++;
        }
    });
    
    // Hide section entirely if no values are present
    if (renderedCount > 0) {
        sectionWrapper.classList.remove('hidden');
        
        // Set dynamic titles for religion-specific settings
        if (sectionWrapper.id === 'csec-horoscope') {
            if (appState.religion === 'Muslim') {
                document.getElementById('csec-horoscope-title').textContent = 'Religious & Sect Details';
            } else if (appState.religion === 'Sikh') {
                document.getElementById('csec-horoscope-title').textContent = 'Religious Details';
            } else if (appState.religion === 'Christian') {
                document.getElementById('csec-horoscope-title').textContent = 'Parish & Denomination';
            } else {
                document.getElementById('csec-horoscope-title').textContent = 'Horoscope & Astrology';
            }
        }
    } else {
        sectionWrapper.classList.add('hidden');
    }
}

// Helpers for formatted lists of fields
function getPersonalFieldsList() {
    return [
        { id: 'field-fullName', label: 'Full Name', fullWidth: true },
        { id: 'field-dob', label: 'Date of Birth', type: 'date' },
        { id: 'field-tob', label: 'Time of Birth', type: 'time' },
        { id: 'field-pob', label: 'Place of Birth' },
        { id: 'field-height', label: 'Height' },
        { id: 'field-complexion', label: 'Complexion' },
        { id: 'field-bloodGroup', label: 'Blood Group' }
    ];
}

function getHoroscopeFieldsList() {
    const list = [
        { id: 'field-caste', label: 'Caste' }
    ];
    
    // Append religion specific fields
    if (appState.religion === 'Hindu') {
        list.push(
            { id: 'field-gotra', label: 'Gotra' },
            { id: 'field-rashi', label: 'Rashi' },
            { id: 'field-nakshatra', label: 'Nakshatra' },
            { id: 'field-manglik', label: 'Manglik' },
            { id: 'field-gan', label: 'Gan' },
            { id: 'field-nadi', label: 'Nadi' }
        );
    } else if (appState.religion === 'Muslim') {
        list.push(
            { id: 'field-muslimSect', label: 'Sect' },
            { id: 'field-maslak', label: 'Maslak' }
        );
    } else if (appState.religion === 'Sikh') {
        list.push(
            { id: 'field-sikhClan', label: 'Clan / Goth' },
            { id: 'field-amritdhari', label: 'Amritdhari' }
        );
    } else if (appState.religion === 'Christian') {
        list.push(
            { id: 'field-denomination', label: 'Denomination' },
            { id: 'field-parish', label: 'Parish/Church' }
        );
    } else if (appState.religion === 'Jain') {
        list.push(
            { id: 'field-jainGotra', label: 'Gotra' },
            { id: 'field-jainSect', label: 'Sect' }
        );
    }
    
    return list;
}

function getEduProfFieldsList() {
    return [
        { id: 'field-education', label: 'Education', fullWidth: true },
        { id: 'field-college', label: 'College/University', fullWidth: true },
        { id: 'field-profession', label: 'Profession', fullWidth: true },
        { id: 'field-company', label: 'Organization' },
        { id: 'field-income', label: 'Annual Income' }
    ];
}

function getFamilyFieldsList() {
    return [
        { id: 'field-fatherName', label: 'Father\'s Name' },
        { id: 'field-fatherOcc', label: 'Father\'s Occ.' },
        { id: 'field-motherName', label: 'Mother\'s Name' },
        { id: 'field-motherOcc', label: 'Mother\'s Occ.' },
        { id: 'field-brothers', label: 'Brothers' },
        { id: 'field-sisters', label: 'Sisters' },
        { id: 'field-familyType', label: 'Family Type' },
        { id: 'field-familyValues', label: 'Family Values' },
        { id: 'field-familyStatus', label: 'Family Status' },
        { id: 'field-nativePlace', label: 'Native Place' }
    ];
}

function getContactFieldsList() {
    return [
        { id: 'field-contactPerson', label: 'Contact Person' },
        { id: 'field-phone', label: 'Phone Number' },
        { id: 'field-email', label: 'Email Address', fullWidth: true },
        { id: 'field-address', label: 'Residence Address', fullWidth: true }
    ];
}

// Utility: Format Date from YYYY-MM-DD to DD-MM-YYYY or readable string
function formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    const day = String(date.getDate()).padStart(2, '0');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
}

// Utility: Format Time from HH:MM 24hr to 12hr format
function formatTime(timeStr) {
    if (!timeStr) return '';
    const [hoursStr, minutesStr] = timeStr.split(':');
    const hours = parseInt(hoursStr);
    const minutes = parseInt(minutesStr);
    if (isNaN(hours) || isNaN(minutes)) return timeStr;
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12;
    const formattedMinutes = String(minutes).padStart(2, '0');
    return `${formattedHours}:${formattedMinutes} ${ampm}`;
}
