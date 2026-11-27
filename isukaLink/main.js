(function () {
// isukaLink application behavior for Karambi Sector, Nyamasheke District.

const REGION_NAME = 'Karambi Sector, Nyamasheke District';
const TOOL_STORE_ADDRESS = 'Karambi Sector Cooperative Tool Store (Near Karambi Center)';
const LEADER_NAME = 'Emmanuel Habiyaremye (Sector Tool Leader)';
const LEADER_PHONE = '+250 788 412 309';

const PROTOTYPE_BOOKINGS_KEY = 'isukalink_prototype_bookings';

const IMG = {
  hero: './images/hero_rwanda_farmland_1795770440988.jpg',
  tractor: './images/tool_walking_tractor_1795770442302.jpg',
  hoes: './images/tool_isuka_hoes_1795770441511.jpg',
  sprayerPlanter: './images/tool_sprayer_planter_1795770441674.jpg',
  solarPump: './images/tool_solar_irrigation_1795770441664.jpg',
  sprinkler: './images/tool_drip_sprinkler_1795770441604.jpg',
  sheller: './images/tool_maize_sheller_1795770442449.jpg',
  vetCare: './images/vet_livestock_care_1795770443236.jpg',
};

const TOOL_USAGE_PARTS = [
  {
    id: 'land-prep',
    label: 'Open Fields & Terraces',
    subtitle: 'Land Preparation & Tillage — Used on terraced hillsides and farm plots in Karambi Sector',
  },
  {
    id: 'planting-care',
    label: 'Crop Rows & Nurseries',
    subtitle: 'Planting, Weeding & Spraying — Used in planted bean, maize, and vegetable rows',
  },
  {
    id: 'irrigation',
    label: 'Gardens & Marshlands',
    subtitle: 'Irrigation & Water Supply — Used on valley plots and dry-season vegetable beds',
  },
  {
    id: 'harvest-shed',
    label: 'Threshing Floors & Sheds',
    subtitle: 'Harvest, Processing & Feed — Used at harvest yards and home animal sheds',
  },
];

// Veterinarians serving Karambi Sector, Nyamasheke District
const KARAMBI_VETS = [
  {
    id: 'vet-1',
    name: 'Dr. Patrick Mugisha',
    animals: 'Cows, Pigs & Goats',
    phone: '+250 788 674 310',
    address: 'Karambi Center Cell, Karambi Sector, Nyamasheke District',
    photo: './images/vet-profiles/vet-01.jpg',
    cropClass: 'crop-center',
  },
  {
    id: 'vet-2',
    name: 'Dr. Diane Irakoze',
    animals: 'Hens (Poultry) & Dairy Cows',
    phone: '+250 782 409 885',
    address: 'Gasharu Village, Karambi Sector, Nyamasheke District',
    photo: './images/vet-profiles/vet-02.jpg',
    cropClass: 'crop-left',
  },
  {
    id: 'vet-3',
    name: 'Dr. Jean Claude Ndayizeye',
    animals: 'Swine (Pigs) & Small Ruminants',
    phone: '+250 784 551 920',
    address: 'Kigarama Cell, Karambi Sector, Nyamasheke District',
    photo: './images/vet-profiles/vet-03.jpg',
    cropClass: 'crop-right',
  },
  {
    id: 'vet-4',
    name: 'Dr. Aline Mukeshimana',
    animals: 'Cows, Calves & Backyard Hens',
    phone: '+250 789 330 415',
    address: 'Ruharambuga Border Rd, Karambi Sector, Nyamasheke District',
    photo: './images/vet-profiles/vet-04.jpg',
    cropClass: 'crop-top',
  },
];

// 40 agricultural tools, each with a distinct catalog photo.
const INITIAL_TOOLS = [
  // Part 1: Open Fields & Terraces (10)
  { id: 't-101', partId: 'land-prep', name: '15HP Two-Wheel Walking Tractor', whereUsed: 'Open Terraced Fields', dailyRateRwf: 35000, photo: IMG.tractor, cropClass: 'crop-center', status: 'available', rentedInfo: null, description: 'Diesel walking tractor with rotary plough blades for deep tillage.' },
  { id: 't-102', partId: 'land-prep', name: 'Forged Steel Isuka Hand Hoe Set (5 pcs)', whereUsed: 'Steep Hillside Terraces', dailyRateRwf: 3000, photo: IMG.hoes, cropClass: 'crop-right', status: 'available', rentedInfo: null, description: 'Balanced forged isuka hoes for breaking clods and shaping ridges.' },
  { id: 't-103', partId: 'land-prep', name: 'Four-Prong Digging Fork', whereUsed: 'Heavy Clay Seedbeds', dailyRateRwf: 2500, photo: IMG.hoes, cropClass: 'crop-left', status: 'available', rentedInfo: null, description: 'Hardened steel tines for loosening compacted soil.' },
  { id: 't-104', partId: 'land-prep', name: 'Rotary Tiller & Power Weeder', whereUsed: 'Medium Farm Plots', dailyRateRwf: 28000, photo: IMG.tractor, cropClass: 'crop-left crop-zoom', status: 'available', rentedInfo: null, description: 'Compact rotary cultivator preparing fine seedbeds.' },
  { id: 't-105', partId: 'land-prep', name: 'Three-Prong Hand Soil Cultivator', whereUsed: 'Raised Vegetable Beds', dailyRateRwf: 2000, photo: IMG.hoes, cropClass: 'crop-center crop-zoom', status: 'available', rentedInfo: null, description: 'Curved claw cultivator for aerating topsoil before planting.' },
  { id: 't-106', partId: 'land-prep', name: 'Dual-Blade Hoe & Rake Combo', whereUsed: 'Kitchen Gardens', dailyRateRwf: 2000, photo: IMG.hoes, cropClass: 'crop-left crop-zoom', status: 'available', rentedInfo: null, description: 'Combination hoe and tine fork for quick bed clearing.' },
  { id: 't-107', partId: 'land-prep', name: 'Mouldboard Plough Attachment', whereUsed: 'Valley & Marshland Fields', dailyRateRwf: 14000, photo: IMG.tractor, cropClass: 'crop-right', status: 'available', rentedInfo: null, description: 'Heavy hitch plough turning crop residue deep under.' },
  { id: 't-108', partId: 'land-prep', name: 'Terrace Ridge Shaper & Leveler', whereUsed: 'Hillside Contour Bunds', dailyRateRwf: 9000, photo: IMG.hero, cropClass: 'crop-right', status: 'available', rentedInfo: null, description: 'Shapes contour ridges on terraced slopes to retain rain.' },
  { id: 't-109', partId: 'land-prep', name: 'Subsoiler Soil Ripper Tine', whereUsed: 'Compacted Maize Fields', dailyRateRwf: 16000, photo: IMG.tractor, cropClass: 'crop-center crop-zoom', status: 'available', rentedInfo: null, description: 'Breaks hardpan layers 30cm deep for root growth.' },
  { id: 't-110', partId: 'land-prep', name: 'Long-Handle Trenching Spade Pack', whereUsed: 'Field Drainage Trenches', dailyRateRwf: 3500, photo: IMG.hoes, cropClass: 'crop-center', status: 'available', rentedInfo: null, description: 'Reinforced digging spades for farm water channels.' },

  // Part 2: Crop Rows & Nurseries (10)
  { id: 't-201', partId: 'planting-care', name: 'Motorized Knapsack Mist Sprayer (25L)', whereUsed: 'Bean & Potato Crop Rows', dailyRateRwf: 6500, photo: IMG.sprayerPlanter, cropClass: 'crop-left', status: 'available', rentedInfo: null, description: 'High-pressure mist blower for blight protection.' },
  { id: 't-202', partId: 'planting-care', name: 'Two-Row Precision Push Planter', whereUsed: 'Prepared Maize & Bean Rows', dailyRateRwf: 8000, photo: IMG.sprayerPlanter, cropClass: 'crop-right', status: 'available', rentedInfo: null, description: 'Uniform seed spacing and basal fertilizer placement.' },
  { id: 't-203', partId: 'planting-care', name: 'Single-Row Wheel Hoe Weeder', whereUsed: 'Inter-Row Maize Paths', dailyRateRwf: 4500, photo: IMG.sprayerPlanter, cropClass: 'crop-right crop-zoom', status: 'available', rentedInfo: null, description: 'Push-wheel blade clears young weeds between rows.' },
  { id: 't-204', partId: 'planting-care', name: 'Manual Lever Backpack Sprayer (16L)', whereUsed: 'Seedling Nurseries', dailyRateRwf: 3000, photo: IMG.sprayerPlanter, cropClass: 'crop-left crop-zoom', status: 'available', rentedInfo: null, description: 'Quiet manual pump sprayer for gentle foliar feeding.' },
  { id: 't-205', partId: 'planting-care', name: 'Hand Trowel & Twine Line Marker', whereUsed: 'Transplanting Beds', dailyRateRwf: 1500, photo: IMG.hoes, cropClass: 'crop-right', status: 'available', rentedInfo: null, description: 'Transplanting trowel with measuring twine for straight rows.' },
  { id: 't-206', partId: 'planting-care', name: 'Jab Planter for Zero-Till Fields', whereUsed: 'Mulched Terraces', dailyRateRwf: 3500, photo: IMG.sprayerPlanter, cropClass: 'crop-center', status: 'available', rentedInfo: null, description: 'Hand jab planter drops seed and fertilizer together.' },
  { id: 't-207', partId: 'planting-care', name: 'Fertilizer Side-Dress Hopper', whereUsed: 'Growing Maize & Cabbage Rows', dailyRateRwf: 5000, photo: IMG.sprayerPlanter, cropClass: 'crop-right', status: 'available', rentedInfo: null, description: 'Places fertilizer beside emerging stems without waste.' },
  { id: 't-208', partId: 'planting-care', name: 'Orchard & Coffee Pruning Kit', whereUsed: 'Tea, Coffee & Tree Rows', dailyRateRwf: 3000, photo: IMG.hoes, cropClass: 'crop-center', status: 'available', rentedInfo: null, description: 'Secateurs, pruning saw, and grafting knife for tree crops.' },
  { id: 't-209', partId: 'planting-care', name: 'Brass Lance Mist Boom Extension', whereUsed: 'Climbing Bean Stakes', dailyRateRwf: 2500, photo: IMG.sprayerPlanter, cropClass: 'crop-left', status: 'available', rentedInfo: null, description: '2-meter telescopic brass wand for tall climbing beans.' },
  { id: 't-210', partId: 'planting-care', name: 'Nursery Tray & Dibber Set (20 trays)', whereUsed: 'Vegetable Nurseries', dailyRateRwf: 4000, photo: IMG.solarPump, cropClass: 'crop-right', status: 'available', rentedInfo: null, description: 'Propagation trays for vigorous cabbage and tomato starts.' },

  // Part 3: Gardens & Marshlands (10)
  { id: 't-301', partId: 'irrigation', name: 'Solar Submersible Water Pump Kit', whereUsed: 'Vegetable & Cabbage Beds', dailyRateRwf: 18000, photo: IMG.solarPump, cropClass: 'crop-center', status: 'available', rentedInfo: null, description: 'Zero-fuel solar panel pump with 60m irrigation hose.' },
  { id: 't-302', partId: 'irrigation', name: 'Brass Impact Sprinkler Tripod Set', whereUsed: 'Leafy Greens & Onion Plots', dailyRateRwf: 9500, photo: IMG.sprinkler, cropClass: 'crop-left', status: 'available', rentedInfo: null, description: '360-degree rotating brass sprinkler covering 14m radius.' },
  { id: 't-303', partId: 'irrigation', name: 'Gravity Drip Irrigation Kit (500 m²)', whereUsed: 'Sloped Tomato Gardens', dailyRateRwf: 7500, photo: IMG.sprinkler, cropClass: 'crop-right', status: 'available', rentedInfo: null, description: 'Water-saving drip tape lines with inline emitters.' },
  { id: 't-304', partId: 'irrigation', name: 'High-Flow Stream Intake Pump', whereUsed: 'Karambi Valley Marshlands', dailyRateRwf: 16000, photo: IMG.solarPump, cropClass: 'crop-left crop-zoom', status: 'available', rentedInfo: null, description: 'Centrifugal pump lifting water from valley streams.' },
  { id: 't-305', partId: 'irrigation', name: 'Lay-Flat Delivery Hose Roll (50m)', whereUsed: 'Long Slope Water Transfer', dailyRateRwf: 4000, photo: IMG.solarPump, cropClass: 'crop-right', status: 'available', rentedInfo: null, description: 'Reinforced PVC delivery hose with quick-lock couplings.' },
  { id: 't-306', partId: 'irrigation', name: 'Dual-Line Micro-Sprinkler Kit', whereUsed: 'Seedling & Herb Beds', dailyRateRwf: 6500, photo: IMG.sprinkler, cropClass: 'crop-center', status: 'available', rentedInfo: null, description: 'Fine gentle misting nozzles for young shoots.' },
  { id: 't-307', partId: 'irrigation', name: 'Treadle Foot Water Pump', whereUsed: 'Shallow Wells & Home Plots', dailyRateRwf: 5000, photo: IMG.solarPump, cropClass: 'crop-left', status: 'available', rentedInfo: null, description: 'Foot-operated pump requiring no fuel or electricity.' },
  { id: 't-308', partId: 'irrigation', name: 'Portable Solar Panel Array (300W)', whereUsed: 'Off-Grid Pump Stations', dailyRateRwf: 11000, photo: IMG.solarPump, cropClass: 'crop-top', status: 'available', rentedInfo: null, description: 'Foldable solar panel stand for powering DC water pumps.' },
  { id: 't-309', partId: 'irrigation', name: 'Furrow Siphon Tube Pack (12 tubes)', whereUsed: 'Canal-Fed Crop Furrows', dailyRateRwf: 2500, photo: IMG.sprinkler, cropClass: 'crop-right crop-zoom', status: 'available', rentedInfo: null, description: 'Curved siphons for even gravity water distribution.' },
  { id: 't-310', partId: 'irrigation', name: 'Pressure Regulator & Filter Manifold', whereUsed: 'Mainline Drip Headers', dailyRateRwf: 3500, photo: IMG.sprinkler, cropClass: 'crop-left crop-zoom', status: 'available', rentedInfo: null, description: 'Prevents emitter clogging when pumping from ponds.' },

  // Part 4: Threshing Floors & Sheds (10)
  { id: 't-401', partId: 'harvest-shed', name: 'High-Output Maize Sheller (800 kg/hr)', whereUsed: 'Harvest Courtyards', dailyRateRwf: 22000, photo: IMG.sheller, cropClass: 'crop-center', status: 'available', rentedInfo: null, description: 'Motorized sheller separating dry maize kernels cleanly.' },
  { id: 't-402', partId: 'harvest-shed', name: 'Forage Chaff Cutter for Dairy Cows', whereUsed: 'Zero-Grazing Cow & Pig Sheds', dailyRateRwf: 12000, photo: IMG.sheller, cropClass: 'crop-right', status: 'available', rentedInfo: null, description: 'Chops Napier grass and stover into 2cm silage pieces.' },
  { id: 't-403', partId: 'harvest-shed', name: 'Woven Harvest Basket & Sack Set', whereUsed: 'Harvest Collection Floors', dailyRateRwf: 3000, photo: IMG.sheller, cropClass: 'crop-left', status: 'available', rentedInfo: null, description: '10 harvest baskets and breathable sacks for sorting crops.' },
  { id: 't-404', partId: 'harvest-shed', name: 'Bean & Sorghum Threshing Drum', whereUsed: 'Dry Bean Threshing Yards', dailyRateRwf: 18000, photo: IMG.sheller, cropClass: 'crop-center crop-zoom', status: 'available', rentedInfo: null, description: 'Gentle beater drum that threshes dried beans cleanly.' },
  { id: 't-405', partId: 'harvest-shed', name: 'Heavy-Duty Farm Wheelbarrow Cart', whereUsed: 'Animal Sheds & Field Harvest', dailyRateRwf: 3500, photo: IMG.hero, cropClass: 'crop-right', status: 'available', rentedInfo: null, description: 'Steel tray wheelbarrow for fodder, manure, and sacks.' },
  { id: 't-406', partId: 'harvest-shed', name: 'Potato Harvest Grader & Sieve', whereUsed: 'Sorting & Packing Sheds', dailyRateRwf: 5500, photo: IMG.sheller, cropClass: 'crop-left crop-zoom', status: 'available', rentedInfo: null, description: 'Mesh grading table separating seed and market tubers.' },
  { id: 't-407', partId: 'harvest-shed', name: 'Stainless Dairy Milking Churn (40L)', whereUsed: 'Home Cow Sheds', dailyRateRwf: 4000, photo: IMG.vetCare, cropClass: 'crop-right', status: 'available', rentedInfo: null, description: 'Food-grade lockable milk transport churn with strainer.' },
  { id: 't-408', partId: 'harvest-shed', name: 'Digital Hanging Harvest Scale (200kg)', whereUsed: 'Cooperative Weighing Points', dailyRateRwf: 3000, photo: IMG.sheller, cropClass: 'crop-left', status: 'available', rentedInfo: null, description: 'Backlit digital crane scale for harvest weighing.' },
  { id: 't-409', partId: 'harvest-shed', name: 'Grain Winnowing Fan Blower', whereUsed: 'Post-Threshing Cleaning Floors', dailyRateRwf: 7500, photo: IMG.sheller, cropClass: 'crop-right crop-zoom', status: 'available', rentedInfo: null, description: 'Removes chaff and dust from shelled maize and beans.' },
  { id: 't-410', partId: 'harvest-shed', name: 'Poultry & Pig Feed Mixer Drum', whereUsed: 'Hen & Pig Feed Rooms', dailyRateRwf: 8500, photo: IMG.sheller, cropClass: 'crop-center', status: 'available', rentedInfo: null, description: 'Rotary drum for blending maize bran and soya rations.' },
];

const TOOL_PHOTO_BY_ID = Object.fromEntries(
  INITIAL_TOOLS.map((tool, index) => [
    tool.id,
    `./images/tool-catalog/tool-${String(index + 1).padStart(2, '0')}.jpg`,
  ])
);
INITIAL_TOOLS.forEach((tool) => {
  tool.photo = TOOL_PHOTO_BY_ID[tool.id];
});

function todayIso() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function addDaysIso(iso, days) {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + days);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatRwf(amount) {
  return `RWF ${Number(amount || 0).toLocaleString('en-US')}`;
}

function calcDays(startDate, returnDate) {
  if (!startDate || !returnDate) return 0;
  const s = new Date(`${startDate}T00:00:00`);
  const e = new Date(`${returnDate}T00:00:00`);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime()) || e < s) return 0;
  return Math.floor((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24)) + 1;
}

function loadPrototypeBookings() {
  const raw = sessionStorage.getItem(PROTOTYPE_BOOKINGS_KEY);
  if (!raw) return [];
  const bookings = JSON.parse(raw);
  if (!Array.isArray(bookings)) {
    throw new TypeError('Prototype booking data must be an array.');
  }
  return bookings;
}

function savePrototypeBookings() {
  sessionStorage.setItem(PROTOTYPE_BOOKINGS_KEY, JSON.stringify(store.bookings));
}

const store = {
  tools: structuredClone(INITIAL_TOOLS),
  bookings: loadPrototypeBookings(),
};

store.bookings.forEach((booking) => {
  const tool = store.tools.find((item) => item.id === booking.toolId);
  if (tool && booking.status === 'rented') {
    tool.status = 'rented';
    tool.rentedInfo = {
      farmerName: booking.farmerName,
      startDate: booking.startDate,
      returnDate: booking.returnDate,
      returnLocation: booking.returnLocation,
      leaderPhone: booking.leaderPhone,
    };
  }
});

const TODAY = todayIso();

const ui = {
  currentUserId: sessionStorage.getItem('isukalink_current_user'),
  authTab: 'login',
  loginId: '',
  loginError: '',
  regError: '',

  activeToolPart: 'land-prep',
  toolSearch: '',
  revealedVetIds: {},

  farmerTab: 'tools',
  adminTab: 'bookings',
  vetTab: 'directory',
  mobileSidebarOpen: false,

  // Rental modal state
  rentToolId: null,
  rentStartDate: TODAY,
  rentReturnDate: addDaysIso(TODAY, 1),
  rentNotice: '',

  addToolModalOpen: false,
  addToolError: '',
  registrationMessage: '',
};

function currentUser() {
  if (ui.currentUserId !== 'emanuel-admin') return null;
  return {
    id: 'emanuel-admin',
    memberId: 'Emanuel',
    fullName: 'Emanuel',
    role: 'admin',
    verificationStatus: 'confirmed',
    region: REGION_NAME,
  };
}

function statusBadgeHtml(status) {
  if (status === 'confirmed' || status === 'available') {
    return `<span class="status-text status-ok">${status === 'available' ? 'Available' : 'Confirmed'}</span>`;
  }
  if (status === 'rented') {
    return `<span class="status-text status-warn">Rented</span>`;
  }
  if (status === 'pending_confirmation') {
    return `<span class="status-text status-warn">Awaiting Admin Confirmation</span>`;
  }
  if (status === 'returned') {
    return `<span class="status-text status-ok">Returned</span>`;
  }
  return `<span class="status-text status-bad">${escapeHtml(status)}</span>`;
}

function renderToolsGallery(isWorkspace = false) {
  const activePart = TOOL_USAGE_PARTS.find((p) => p.id === ui.activeToolPart) || TOOL_USAGE_PARTS[0];
  const filtered = store.tools.filter((t) => {
    if (t.partId !== ui.activeToolPart) return false;
    if (ui.toolSearch.trim()) {
      const q = ui.toolSearch.toLowerCase();
      return (
        t.name.toLowerCase().includes(q) ||
        t.whereUsed.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return `
    <section id="tools-gallery" class="${isWorkspace ? '' : 'section-block'}">
      <div class="${isWorkspace ? '' : 'container'}">
        <div class="section-header">
          <div>
            <h2 class="section-title">Tools Classified by Where They Will Be Used</h2>
            <p class="section-desc">${escapeHtml(activePart.subtitle)}</p>
          </div>
          <div class="tabular" style="font-size:0.8rem;color:var(--ink-muted);">
            Showing ${filtered.length} of 10 tools · ${REGION_NAME}
          </div>
        </div>

        <div class="category-tabs">
          ${TOOL_USAGE_PARTS.map(
            (p) => `
            <button
              type="button"
              class="category-tab ${ui.activeToolPart === p.id ? 'active' : ''}"
              data-action="select-part"
              data-part="${p.id}"
            >
              ${escapeHtml(p.label)} (10)
            </button>
          `
          ).join('')}
        </div>

        <div class="filter-toolbar">
          <div style="flex:1;min-width:240px;">
            <input
              id="tool-search-input"
              type="text"
              class="field-input"
              value="${escapeHtml(ui.toolSearch)}"
              placeholder="Search tools or where used in Karambi Sector..."
            />
          </div>
          <div style="font-size:0.78rem;color:var(--forest);font-weight:600;">
            Return Point: ${TOOL_STORE_ADDRESS} · Leader: ${LEADER_PHONE}
          </div>
        </div>

        <div class="gallery-grid">
          ${filtered
            .map((tool) => {
              const isRented = tool.status === 'rented';
              return `
              <article class="tool-card">
                <div>
                  <div class="tool-photo-wrap ${escapeHtml(tool.cropClass || 'crop-center')}">
                    ${
                      tool.photo
                        ? `<img
                            src="${escapeHtml(tool.photo)}"
                            alt="${escapeHtml(tool.name)}"
                            loading="lazy"
                          />`
                        : `<div class="tool-photo-placeholder">Add a unique photo when this tool is listed.</div>`
                    }
                  </div>
                  <div class="tool-body">
                    <div class="tool-meta">
                      <span>${escapeHtml(tool.whereUsed)}</span>
                      ${statusBadgeHtml(tool.status)}
                    </div>
                    <h3 class="tool-title">${escapeHtml(tool.name)}</h3>
                    <p class="tool-desc">${escapeHtml(tool.description)}</p>
                    ${
                      isRented
                        ? `<div class="tool-rented-info">
                            <strong>Rented</strong> (Return: <span class="tabular">${escapeHtml(
                              tool.rentedInfo?.returnDate || ''
                            )}</span>)<br/>
                            Check after 24 hours or contact leader: <strong class="mono">${LEADER_PHONE}</strong><br/>
                            Return at: ${TOOL_STORE_ADDRESS}
                          </div>`
                        : ''
                    }
                  </div>
                </div>
                <div class="tool-footer">
                  <div>
                    <div class="tool-price tabular">${formatRwf(tool.dailyRateRwf)}</div>
                    <div class="tool-unit">cost for 1 day</div>
                  </div>
                  <button
                    type="button"
                    class="btn ${isRented ? 'btn-outline' : 'btn-forest'} btn-sm"
                    ${isRented ? 'disabled' : ''}
                    data-action="open-rent-modal"
                    data-id="${tool.id}"
                  >
                    ${isRented ? 'Rented' : 'Rent Tool'}
                  </button>
                </div>
              </article>
            `;
            })
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderVetCircularSection(isWorkspace = false) {
  return `
    <section id="vet-care" class="${isWorkspace ? '' : 'section-block'}">
      <div class="${isWorkspace ? '' : 'container'}">
        <div class="section-header">
          <div>
            <h2 class="section-title">Meet Veterinary Professionals</h2>
            <p class="section-desc">
              Serving cows, pigs, hens, and goats in ${REGION_NAME}. Click "Meet Veterinary" to get their phone number and address automatically.
            </p>
          </div>
        </div>

        <div class="vet-circle-grid">
          ${KARAMBI_VETS.map((vet) => {
            const revealed = Boolean(ui.revealedVetIds[vet.id]);
            return `
              <article class="vet-circle-card">
                <div class="vet-avatar-circle">
                  <img
                    src="${escapeHtml(vet.photo)}"
                    alt="${escapeHtml(vet.name)}"
                    referrerpolicy="no-referrer"
                    style="${
                      vet.cropClass === 'crop-left'
                        ? 'object-position: 20% center;'
                        : vet.cropClass === 'crop-right'
                        ? 'object-position: 80% center;'
                        : vet.cropClass === 'crop-top'
                        ? 'object-position: center 15%;'
                        : 'object-position: center center;'
                    }"
                  />
                </div>
                <div>
                  <h3 style="font-size:1.05rem;font-weight:700;color:var(--forest);">${escapeHtml(vet.name)}</h3>
                  <p style="font-size:0.8rem;color:var(--ink-muted);margin-top:3px;">${escapeHtml(vet.animals)}</p>
                </div>

                <button
                  type="button"
                  class="btn ${revealed ? 'btn-leaf' : 'btn-forest'} btn-sm"
                  style="width:100%;"
                  data-action="meet-vet"
                  data-id="${vet.id}"
                >
                  ${revealed ? 'Hide Contact Info' : 'Meet Veterinary'}
                </button>

                ${
                  revealed
                    ? `<div class="vet-contact-box">
                        <div><strong>Phone:</strong> <span class="mono">${escapeHtml(vet.phone)}</span></div>
                        <div style="margin-top:4px;"><strong>Address:</strong> ${escapeHtml(vet.address)}</div>
                      </div>`
                    : ''
                }
              </article>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderPublicPortal() {
  return `
    ${ui.rentNotice ? `<div class="container" style="margin:18px auto;"><div class="notice-banner notice-leaf">${escapeHtml(ui.rentNotice)}</div></div>` : ''}
    ${renderToolsGallery(false)}
    ${renderVetCircularSection(false)}
  `;
}

function renderAuthPage() {
  const authMain = document.getElementById('auth-main');
  const pendingPanel = document.getElementById('auth-pending');
  if (!authMain || !pendingPanel) return;

  const registrationComplete = Boolean(ui.registrationMessage);
  authMain.hidden = registrationComplete;
  pendingPanel.hidden = !registrationComplete;

  const message = document.getElementById('pending-message');
  if (message) message.textContent = ui.registrationMessage;

  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  if (loginForm && registerForm) {
    const showLogin = ui.authTab === 'login';
    loginForm.hidden = !showLogin;
    registerForm.hidden = showLogin;
    document.querySelectorAll('[data-action="switch-auth"]').forEach((button) => {
      const active = button.getAttribute('data-tab') === ui.authTab;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', String(active));
    });
  }

  const loginId = document.getElementById('login-id');
  if (loginId && ui.loginId) loginId.value = ui.loginId;
  const loginError = document.getElementById('login-error');
  const regError = document.getElementById('reg-error');
  if (loginError) {
    loginError.textContent = ui.loginError;
    loginError.hidden = !ui.loginError;
  }
  if (regError) {
    regError.textContent = ui.regError;
    regError.hidden = !ui.regError;
  }
}

function renderBookedToolsWorkspace(user) {
  const bookings = store.bookings.filter((booking) => booking.status === 'rented');
  const bookingRows = bookings.map((booking) => `
    <article class="booked-tool-row">
      <div>
        <h2>${escapeHtml(booking.toolName)}</h2>
        <p>Booked by ${escapeHtml(booking.farmerName)}</p>
      </div>
      <div class="booked-tool-dates">
        <span>Pickup: <strong>${escapeHtml(booking.startDate)}</strong></span>
        <span>Return: <strong>${escapeHtml(booking.returnDate)}</strong></span>
      </div>
      <div class="booked-tool-total">${formatRwf(booking.totalRwf)}</div>
    </article>
  `).join('');

  return `
    <div class="workspace-shell">
      <aside class="sidebar">
        <div>
          <span class="brand-wordmark">isukaLink</span>
          <nav class="sidebar-nav" aria-label="Administrator navigation">
            <span class="sidebar-link active">Booked tools <span>${bookings.length}</span></span>
          </nav>
        </div>
        <div class="workspace-profile">
          <strong>${escapeHtml(user.fullName)}</strong>
          <span>Administrator · Prototype</span>
          <button type="button" data-action="logout">Sign out</button>
        </div>
      </aside>
      <div class="workspace-main">
        <header class="workspace-topbar">
          <div>
            <strong>Booked tools</strong>
            <span class="workspace-location">${REGION_NAME}</span>
          </div>
          <div class="workspace-header-actions">
            <a href="tel:+250788412309">Contact</a>
            <button type="button" class="btn btn-outline btn-sm" data-action="logout">Public home</button>
          </div>
        </header>
        <main class="workspace-content booked-tools-content">
          <div class="booked-tools-heading">
            <div>
              <p class="hero-kicker">Live prototype view</p>
              <h1>Booked tools</h1>
              <p>Bookings created in this browser session appear here. No account or booking database is connected.</p>
            </div>
            <div class="booked-tools-count"><strong>${bookings.length}</strong><span>active bookings</span></div>
          </div>
          <section class="booked-tools-list" aria-label="Current tool bookings">
            ${bookingRows || `
              <div class="booked-tools-empty">
                <span aria-hidden="true">⌁</span>
                <h2>No tools booked yet</h2>
                <p>When a farmer books a tool, its details will appear here for this browser session.</p>
                <button type="button" class="btn btn-forest btn-sm" data-action="logout">Browse the tool gallery</button>
              </div>
            `}
          </section>
        </main>
      </div>
    </div>
  `;
}

function renderWorkspaceShell(user) {
  if (user.role === 'admin') return renderBookedToolsWorkspace(user);

  const pendingUsers = [];
  const myBookings = store.bookings.filter((b) => b.farmerId === user.id);

  const navItems =
    user.role === 'farmer'
      ? [
          { id: 'tools', label: 'Tools Gallery (40)' },
          { id: 'vets', label: 'Meet Veterinary' },
          { id: 'rentals', label: `My Rentals (${myBookings.length})` },
        ]
      : user.role === 'vet'
      ? [{ id: 'directory', label: 'Karambi Vets & Farmers' }]
      : [
          { id: 'approvals', label: `Confirmations (${pendingUsers.length})` },
          { id: 'rentals', label: `Rented Tools (${store.bookings.length})` },
          { id: 'catalog', label: `All Tools (${store.tools.length})` },
          { id: 'members', label: 'Members' },
        ];

  const activeNav =
    user.role === 'farmer' ? ui.farmerTab : user.role === 'vet' ? ui.vetTab : ui.adminTab;

  let bodyHtml = '';

  if (user.role === 'farmer') {
    if (ui.farmerTab === 'tools') {
      bodyHtml = `
        ${ui.rentNotice ? `<div class="notice-banner notice-leaf" style="margin-bottom:18px;">${escapeHtml(ui.rentNotice)}</div>` : ''}
        ${renderToolsGallery(true)}
      `;
    } else if (ui.farmerTab === 'vets') {
      bodyHtml = renderVetCircularSection(true);
    } else {
      bodyHtml = `
        <h1 style="font-size:1.5rem;font-weight:700;color:var(--forest);margin-bottom:14px;">My Tool Rentals</h1>
        <div class="panel-box">
          ${
            myBookings.length === 0
              ? `<div style="padding:32px;text-align:center;color:var(--ink-muted);">You have not rented any tools yet.</div>`
              : myBookings
                  .map(
                    (b) => `
              <div class="list-row">
                <div>
                  <div style="display:flex;align-items:center;gap:10px;">
                    <strong>${escapeHtml(b.toolName)}</strong>
                    ${statusBadgeHtml(b.status)}
                  </div>
                  <div class="tabular" style="font-size:0.8rem;color:var(--ink-muted);margin-top:4px;">
                    Start: ${escapeHtml(b.startDate)} · Return Day: ${escapeHtml(b.returnDate)} · 1-Day Rate: ${formatRwf(
                      b.dailyRateRwf
                    )} · Total: <strong>${formatRwf(b.totalRwf)}</strong>
                  </div>
                  <div style="font-size:0.78rem;color:var(--forest);margin-top:4px;">
                    Return to: ${escapeHtml(b.returnLocation)} · Leader: <span class="mono">${escapeHtml(
                      b.leaderPhone
                    )}</span>
                  </div>
                </div>
              </div>
            `
                  )
                  .join('')
          }
        </div>
      `;
    }
  } else if (user.role === 'vet') {
    bodyHtml = `
      <h1 style="font-size:1.5rem;font-weight:700;color:var(--forest);margin-bottom:8px;">Karambi Sector Veterinary Directory</h1>
      <p style="font-size:0.875rem;color:var(--ink-muted);margin-bottom:20px;">
        Farmers in ${REGION_NAME} contact you directly using your phone number and address below.
      </p>
      ${renderVetCircularSection(true)}
    `;
  } else {
    // Admin
    if (ui.adminTab === 'approvals') {
      bodyHtml = `
        <h1 style="font-size:1.5rem;font-weight:700;color:var(--forest);margin-bottom:14px;">Confirm Registered Farmers &amp; Vets</h1>
        <div class="panel-box">
          ${
            pendingUsers.length === 0
              ? `<div style="padding:32px;text-align:center;color:var(--ink-muted);">All members are confirmed.</div>`
              : pendingUsers
                  .map(
                    (u) => `
                <div class="list-row">
                  <div>
                    <div style="display:flex;align-items:center;gap:10px;">
                      <strong>${escapeHtml(u.fullName)}</strong>
                      <span class="mono" style="font-size:0.78rem;color:var(--forest);">ID: ${escapeHtml(
                        u.memberId
                      )}</span>
                      <span style="text-transform:capitalize;font-size:0.78rem;color:var(--ink-muted);">${escapeHtml(
                        u.role
                      )}</span>
                      ${statusBadgeHtml(u.verificationStatus)}
                    </div>
                    <div style="font-size:0.78rem;color:var(--ink-muted);margin-top:4px;">
                      ${escapeHtml(u.region)} · ${escapeHtml(u.phone)} · ${escapeHtml(u.summary || '')}
                    </div>
                  </div>
                  <div style="display:flex;gap:8px;">
                    <button type="button" class="btn btn-forest btn-sm" data-action="admin-confirm-user" data-id="${u.id}">Confirm</button>
                    <button type="button" class="btn btn-danger-outline btn-sm" data-action="admin-reject-user" data-id="${u.id}">Decline</button>
                  </div>
                </div>
              `
                  )
                  .join('')
          }
        </div>
      `;
    } else if (ui.adminTab === 'rentals') {
      bodyHtml = `
        <h1 style="font-size:1.5rem;font-weight:700;color:var(--forest);margin-bottom:14px;">Rented Tools &amp; Returns (${REGION_NAME})</h1>
        <div class="panel-box">
          ${
            store.bookings.length === 0
              ? `<div style="padding:32px;text-align:center;color:var(--ink-muted);">No active rentals yet.</div>`
              : store.bookings
                  .map(
                    (b) => `
                <div class="list-row">
                  <div>
                    <div style="display:flex;align-items:center;gap:10px;">
                      <strong>${escapeHtml(b.toolName)}</strong>
                      ${statusBadgeHtml(b.status)}
                    </div>
                    <div class="tabular" style="font-size:0.78rem;color:var(--ink-muted);margin-top:4px;">
                      Farmer: ${escapeHtml(b.farmerName)} · From ${escapeHtml(b.startDate)} to ${escapeHtml(
                      b.returnDate
                    )} · Total: <strong>${formatRwf(b.totalRwf)}</strong>
                    </div>
                  </div>
                  ${
                    b.status === 'rented'
                      ? `<button type="button" class="btn btn-forest btn-sm" data-action="mark-tool-returned" data-booking="${b.id}" data-tool="${b.toolId}">Mark Returned (Set Available)</button>`
                      : ''
                  }
                </div>
              `
                  )
                  .join('')
          }
        </div>
      `;
    } else if (ui.adminTab === 'catalog') {
      bodyHtml = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;flex-wrap:wrap;gap:12px;">
          <h1 style="font-size:1.5rem;font-weight:700;color:var(--forest);">All Tools (${store.tools.length})</h1>
          <button type="button" class="btn btn-forest btn-sm" data-action="open-add-tool">+ Add Tool</button>
        </div>
        <div class="panel-box data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Tool</th>
                <th>Where Used</th>
                <th>1-Day Cost</th>
                <th>Status</th>
                <th style="text-align:right;">Toggle</th>
              </tr>
            </thead>
            <tbody>
              ${store.tools
                .map(
                  (t) => `
                <tr>
                  <td><strong>${escapeHtml(t.name)}</strong></td>
                  <td>${escapeHtml(t.whereUsed)}</td>
                  <td class="tabular">${formatRwf(t.dailyRateRwf)}</td>
                  <td>${statusBadgeHtml(t.status)}</td>
                  <td style="text-align:right;">
                    <button type="button" class="btn btn-outline btn-sm" data-action="toggle-tool-status" data-id="${t.id}">
                      ${t.status === 'available' ? 'Set Rented' : 'Set Available'}
                    </button>
                  </td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    } else {
      bodyHtml = `
        <h1 style="font-size:1.5rem;font-weight:700;color:var(--forest);margin-bottom:14px;">Members in ${REGION_NAME}</h1>
        <div class="panel-box data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Member ID</th>
                <th>Name</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
            </tbody>
          </table>
        </div>
      `;
    }
  }

  return `
    <div class="workspace-shell">
      <aside class="sidebar ${ui.mobileSidebarOpen ? 'mobile-open' : ''}">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <button type="button" data-action="logout" class="brand-wordmark" style="background:none;border:none;padding:0;">isukaLink</button>
            ${
              ui.mobileSidebarOpen
                ? `<button type="button" data-action="close-mobile" style="background:none;border:none;color:var(--leaf);font-size:1.1rem;">✕</button>`
                : ''
            }
          </div>
          <nav class="sidebar-nav">
            ${navItems
              .map(
                (item) => `
              <button
                type="button"
                class="sidebar-link ${activeNav === item.id ? 'active' : ''}"
                data-action="select-tab"
                data-tab="${item.id}"
              >
                ${escapeHtml(item.label)}
              </button>
            `
              )
              .join('')}
          </nav>

          <div style="margin-top:24px;padding-top:16px;border-top:1px solid var(--forest-soft);">
            <div style="font-size:0.72rem;color:var(--leaf);margin-bottom:8px;">Switch Role</div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
              ${(['farmer', 'vet', 'admin'])
                .map(
                  (r) => `
                <button
                  type="button"
                  data-action="switch-role"
                  data-role="${r}"
                  style="padding:6px;border-radius:6px;border:none;font-size:0.72rem;font-weight:700;text-transform:capitalize;background:${
                    user.role === r ? 'var(--leaf)' : 'var(--forest-soft)'
                  };color:${user.role === r ? 'var(--forest)' : '#FFFFFF'};"
                >
                  ${r}
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        </div>

        <div style="padding-top:16px;border-top:1px solid var(--forest-soft);font-size:0.78rem;">
          <div style="font-weight:700;">${escapeHtml(user.fullName)}</div>
          <div style="color:var(--leaf);font-size:0.74rem;">${REGION_NAME}</div>
          <div style="display:flex;justify-content:space-between;margin-top:10px;">
            <button type="button" data-action="logout" style="background:none;border:none;color:#E7F7D8;padding:0;font-size:0.78rem;">Sign Out</button>
          </div>
        </div>
      </aside>

      <div class="workspace-main">
        <header class="workspace-topbar">
          <div style="display:flex;align-items:center;gap:12px;">
            <button type="button" class="btn btn-outline btn-sm mobile-menu-btn" data-action="open-mobile">Menu</button>
            <span style="font-size:0.86rem;color:var(--ink-muted);">
              <strong style="color:var(--forest);text-transform:capitalize;">${escapeHtml(user.role)}</strong> · ${REGION_NAME}
            </span>
          </div>
          <button type="button" class="btn btn-outline btn-sm" data-action="logout">Home Portal</button>
        </header>
        <main class="workspace-content">${bodyHtml}</main>
      </div>
    </div>
  `;
}

function renderModals() {
  let html = '';

  if (ui.rentToolId) {
    const tool = store.tools.find((t) => t.id === ui.rentToolId);
    if (tool) {
      const days = calcDays(ui.rentStartDate, ui.rentReturnDate);
      const total = days > 0 ? days * tool.dailyRateRwf : 0;
      const user = currentUser();

      html += `
        <div class="backdrop" role="dialog" aria-modal="true">
          <div class="modal-card">
            <div class="modal-head">
              <div>
                <h2 style="font-size:1.05rem;font-weight:700;">Rent Agricultural Tool</h2>
                <div style="font-size:0.76rem;color:#E7F7D8;">${escapeHtml(tool.name)}</div>
              </div>
              <button type="button" class="btn btn-leaf btn-sm" data-action="close-rent-modal">Close</button>
            </div>
            <form id="rent-tool-form" class="modal-body form-stack">
              <div class="form-row-2">
                <div>
                  <label class="field-label" for="rent-today">Date of Today (Start Date)</label>
                  <input id="rent-today" type="date" class="field-input tabular" value="${escapeHtml(ui.rentStartDate)}" required />
                </div>
                <div>
                  <label class="field-label" for="rent-return">Day to Return</label>
                  <input id="rent-return" type="date" class="field-input tabular" value="${escapeHtml(ui.rentReturnDate)}" required />
                </div>
              </div>

              <div class="form-row-2">
                <div>
                  <label class="field-label" for="rent-daily-cost">Cost for One Day (RWF)</label>
                  <input id="rent-daily-cost" type="text" class="field-input tabular" value="${formatRwf(tool.dailyRateRwf)}" readonly />
                </div>
                <div>
                  <label class="field-label" for="rent-total-cost">Total Rental Cost</label>
                  <input id="rent-total-cost" type="text" class="field-input tabular" value="${
                    days > 0 ? `${formatRwf(total)} (${days} day${days > 1 ? 's' : ''})` : 'Invalid dates'
                  }" readonly />
                </div>
              </div>

              ${
                !user
                  ? `<div>
                      <label class="field-label" for="rent-farmer-name">Your Name / Member ID</label>
                      <input id="rent-farmer-name" type="text" class="field-input" placeholder="Your name" required />
                    </div>`
                  : ''
              }

              <div class="notice-banner notice-leaf">
                <strong>Return Place &amp; Leader Contact:</strong><br/>
                Return to: <strong>${TOOL_STORE_ADDRESS}</strong><br/>
                Leader: <strong>${LEADER_NAME}</strong> · <span class="mono">${LEADER_PHONE}</span><br/>
                <em>After renting, this tool changes from Available to Rented. Check after 24 hours or contact the leader.</em>
              </div>

              ${
                days <= 0
                  ? `<div class="notice-banner notice-err">Return day must be on or after today's date.</div>`
                  : ''
              }

              <div style="display:flex;justify-content:flex-end;gap:10px;">
                <button type="button" class="btn btn-outline" data-action="close-rent-modal">Cancel</button>
                <button type="submit" class="btn btn-forest" ${days <= 0 ? 'disabled' : ''}>
                  Confirm Rent Tool
                </button>
              </div>
            </form>
          </div>
        </div>
      `;
    }
  }

  if (ui.addToolModalOpen) {
    html += `
      <div class="backdrop" role="dialog" aria-modal="true">
        <div class="modal-card">
          <div class="modal-head">
            <h2 style="font-size:1.05rem;font-weight:700;">Add Tool by Where It Will Be Used</h2>
            <button type="button" class="btn btn-leaf btn-sm" data-action="close-add-tool">Close</button>
          </div>
          <form id="add-tool-form" class="modal-body form-stack">
            <div>
              <label class="field-label" for="add-name">Tool Name</label>
              <input id="add-name" type="text" class="field-input" required />
            </div>
            <div class="form-row-2">
              <div>
                <label class="field-label" for="add-part">Where It Will Be Used</label>
                <select id="add-part" class="field-select">
                  ${TOOL_USAGE_PARTS.map((p) => `<option value="${p.id}">${escapeHtml(p.label)}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="field-label" for="add-rate">Cost for One Day (RWF)</label>
                <input id="add-rate" type="number" class="field-input tabular" value="5000" min="500" step="500" required />
              </div>
            </div>
            <div>
              <label class="field-label" for="add-where">Specific Place Used</label>
              <input id="add-where" type="text" class="field-input" placeholder="e.g. Hillside Terraces" required />
            </div>
            <div>
              <label class="field-label" for="add-desc">Description</label>
              <textarea id="add-desc" rows="2" class="field-textarea" required></textarea>
            </div>
            <div>
              <label class="field-label" for="add-photo">Unique photo URL (optional)</label>
              <input id="add-photo" type="url" class="field-input" placeholder="https://example.com/tool-photo.jpg" />
            </div>
            ${ui.addToolError ? `<div class="notice-banner notice-err">${escapeHtml(ui.addToolError)}</div>` : ''}
            <div style="display:flex;justify-content:flex-end;gap:10px;">
              <button type="button" class="btn btn-outline" data-action="close-add-tool">Cancel</button>
              <button type="submit" class="btn btn-forest">Save Tool</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  return html;
}

function render() {
  if (document.body.getAttribute('data-page') === 'auth') {
    const user = currentUser();
    if (user && user.verificationStatus === 'confirmed') {
      window.location.replace('./index.html');
      return;
    }
    renderAuthPage();
    bindEvents();
    return;
  }

  const root = document.getElementById('app');
  if (!root) return;

  const user = currentUser();
  const landingShell = document.querySelector('.landing-shell');
  const contactSection = document.getElementById('contact');
  const siteFooter = document.querySelector('.site-footer');
  if (landingShell) landingShell.hidden = Boolean(user);
  if (contactSection) contactSection.hidden = Boolean(user);
  if (siteFooter) siteFooter.hidden = Boolean(user);
  let html = '';

  if (!user) {
    html = renderPublicPortal();
  } else {
    html = renderWorkspaceShell(user);
  }

  root.innerHTML = html + renderModals();
  bindEvents();
}

function bindEvents() {
  document.querySelectorAll('[data-action]').forEach((el) => {
    if (el.dataset.bound === 'true') return;
    el.dataset.bound = 'true';
    el.addEventListener('click', (e) => {
      const target = e.currentTarget;
      const action = target.getAttribute('data-action');

      if (action === 'switch-auth') {
        ui.authTab = target.getAttribute('data-tab');
        ui.loginError = '';
        ui.regError = '';
        ui.registrationMessage = '';
        render();
      } else if (action === 'return-to-login') {
        ui.authTab = 'login';
        ui.registrationMessage = '';
        ui.regError = '';
        render();
      } else if (action === 'select-part') {
        ui.activeToolPart = target.getAttribute('data-part');
        render();
      } else if (action === 'meet-vet') {
        const id = target.getAttribute('data-id');
        ui.revealedVetIds[id] = !ui.revealedVetIds[id];
        render();
      } else if (action === 'open-rent-modal') {
        ui.rentToolId = target.getAttribute('data-id');
        ui.rentStartDate = TODAY;
        ui.rentReturnDate = addDaysIso(TODAY, 1);
        render();
      } else if (action === 'close-rent-modal') {
        ui.rentToolId = null;
        render();
      } else if (action === 'logout') {
        ui.currentUserId = null;
        sessionStorage.removeItem('isukalink_current_user');
        ui.mobileSidebarOpen = false;
        if (document.body.getAttribute('data-page') === 'auth') {
          window.location.href = './index.html';
          return;
        }
        render();
      } else if (action === 'select-tab') {
        const tab = target.getAttribute('data-tab');
        const user = currentUser();
        if (user?.role === 'farmer') ui.farmerTab = tab;
        if (user?.role === 'vet') ui.vetTab = tab;
        if (user?.role === 'admin') ui.adminTab = tab;
        ui.mobileSidebarOpen = false;
        render();
      } else if (action === 'open-mobile') {
        ui.mobileSidebarOpen = true;
        render();
      } else if (action === 'close-mobile') {
        ui.mobileSidebarOpen = false;
        render();
      }
    });
  });

  const searchEl = document.getElementById('tool-search-input');
  if (searchEl) {
    searchEl.addEventListener('input', (e) => {
      ui.toolSearch = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const refocused = document.getElementById('tool-search-input');
      if (refocused) {
        refocused.focus();
        refocused.setSelectionRange(pos, pos);
      }
    });
  }

  const loginForm = document.getElementById('login-form');
  if (loginForm && loginForm.dataset.bound !== 'true') {
    loginForm.dataset.bound = 'true';
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const idVal = document.getElementById('login-id').value.trim();
      const pwVal = document.getElementById('login-pw').value;
      ui.loginId = idVal;
      if (idVal.toLowerCase() !== 'emanuel' || pwVal !== '12345') {
        ui.loginError = 'The name or password does not match the prototype administrator account.';
        render();
        return;
      }
      ui.loginError = '';
      ui.currentUserId = 'emanuel-admin';
      sessionStorage.setItem('isukalink_current_user', ui.currentUserId);
      if (document.body.getAttribute('data-page') === 'auth') {
        window.location.href = './index.html';
        return;
      }
      render();
    });
  }

  const regForm = document.getElementById('register-form');
  if (regForm && regForm.dataset.bound !== 'true') {
    regForm.dataset.bound = 'true';
    regForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fullName = document.getElementById('reg-name').value.trim();
      const password = document.getElementById('reg-pw').value;

      if (password.length < 4) {
        ui.regError = 'Password must be at least 4 characters.';
        render();
        return;
      }

      ui.regError = '';
      ui.registrationMessage = `${fullName ? `Thanks, ${fullName}. ` : 'Thanks. '}This prototype does not save registration details.`;
      render();
    });
  }

  const rentTodayEl = document.getElementById('rent-today');
  const rentReturnEl = document.getElementById('rent-return');
  if (rentTodayEl) {
    rentTodayEl.addEventListener('change', (e) => {
      ui.rentStartDate = e.target.value;
      render();
    });
  }
  if (rentReturnEl) {
    rentReturnEl.addEventListener('change', (e) => {
      ui.rentReturnDate = e.target.value;
      render();
    });
  }

  const rentForm = document.getElementById('rent-tool-form');
  if (rentForm) {
    rentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const tool = store.tools.find((t) => t.id === ui.rentToolId);
      if (!tool) return;
      const days = calcDays(ui.rentStartDate, ui.rentReturnDate);
      if (days <= 0) return;

      const user = currentUser();
      const guestInput = document.getElementById('rent-farmer-name');
      const farmerName = user ? user.fullName : guestInput ? guestInput.value.trim() : 'Karambi Farmer';
      const farmerId = user ? user.id : 'guest-farmer';
      const totalRwf = days * tool.dailyRateRwf;

      // Change tool status immediately from Available -> Rented
      store.tools = store.tools.map((t) =>
        t.id === tool.id
          ? {
              ...t,
              status: 'rented',
              rentedInfo: {
                farmerName,
                startDate: ui.rentStartDate,
                returnDate: ui.rentReturnDate,
                returnLocation: TOOL_STORE_ADDRESS,
                leaderPhone: LEADER_PHONE,
              },
            }
          : t
      );

      store.bookings.unshift({
        id: `bk-${Date.now()}`,
        toolId: tool.id,
        toolName: tool.name,
        farmerId,
        farmerName,
        startDate: ui.rentStartDate,
        returnDate: ui.rentReturnDate,
        dailyRateRwf: tool.dailyRateRwf,
        totalRwf,
        returnLocation: TOOL_STORE_ADDRESS,
        leaderPhone: LEADER_PHONE,
        status: 'rented',
        createdAt: TODAY,
      });

      savePrototypeBookings();
      ui.rentToolId = null;
      ui.rentNotice = `${tool.name} is now Rented (${ui.rentStartDate} to ${ui.rentReturnDate}, Total: ${formatRwf(
        totalRwf
      )}). Return to ${TOOL_STORE_ADDRESS}. Check after 24 hours or contact leader at ${LEADER_PHONE}.`;
      render();
    });
  }

  const addToolForm = document.getElementById('add-tool-form');
  if (addToolForm) {
    addToolForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const partId = document.getElementById('add-part').value;
      const photo = document.getElementById('add-photo').value.trim();
      if (photo && store.tools.some((tool) => tool.photo === photo)) {
        ui.addToolError = 'This photo is already used by another tool. Choose a different image.';
        render();
        return;
      }

      store.tools.unshift({
        id: `t-${Date.now()}`,
        partId,
        name: document.getElementById('add-name').value.trim(),
        whereUsed: document.getElementById('add-where').value.trim(),
        dailyRateRwf: Number(document.getElementById('add-rate').value) || 5000,
        photo,
        cropClass: 'crop-center',
        status: 'available',
        rentedInfo: null,
        description: document.getElementById('add-desc').value.trim(),
      });
      ui.addToolModalOpen = false;
      ui.addToolError = '';
      render();
    });
  }
}

render();

})();
