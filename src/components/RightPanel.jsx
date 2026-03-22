import React, { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Plus,
  Save,
  Sticker,
  Trash2,
  Type,
  Wand2,
  Settings2,
  Smartphone,
  MessageSquare,
  ShoppingCart,
  Image as ImageIcon,
} from "lucide-react";

function ShellCard({ title, children, action = null, compact = false, className = "" }) {
  return (
    <div className={`rounded-[24px] border border-zinc-200 bg-white shadow-sm ${compact ? "p-4" : "p-4 sm:p-5"} ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title ? <h3 className="text-lg font-bold text-zinc-900 sm:text-xl">{title}</h3> : <div />}
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

function StepSection({ icon: Icon, title, subtitle, active, onClick, children, mobile = false }) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-zinc-200 bg-white shadow-sm">
      <button
        type="button"
        onClick={onClick}
        className={`flex w-full items-center justify-between gap-3 px-4 py-4 text-left transition ${active ? "bg-zinc-50" : "hover:bg-zinc-50"}`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${active ? "border-yellow-500 bg-yellow-50" : "border-zinc-300 bg-white"}`}>
            <Icon className={`h-5 w-5 ${active ? "text-yellow-600" : "text-zinc-700"}`} />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-[0.18em] text-zinc-400">Korak</div>
            <div className={`${mobile ? "text-[18px]" : "text-[17px] sm:text-base"} font-semibold text-zinc-900`}>{title}</div>
            <div className="text-xs text-zinc-500">{subtitle}</div>
          </div>
        </div>
        <div className="text-zinc-400">{active ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}</div>
      </button>
      {active ? <div className="border-t border-zinc-200 px-4 pb-4 pt-4">{children}</div> : null}
    </div>
  );
}

function FieldLabel({ children }) {
  return <label className="mb-2 block text-sm font-medium text-zinc-600">{children}</label>;
}

function getFontPreviewLabel(text) {
  const value = (text || "Aa Bb Čć Žž 123").trim();
  if (!value) return "Aa Bb Čć Žž 123";
  return value.length > 10 ? `${value.slice(0, 10)}...` : value;
}

function FontDropdown({ fontLibrary, value, onChange, previewText }) {
  const [isOpen, setIsOpen] = useState(false);
  const selectedFont = useMemo(() => fontLibrary.find((font) => font.family === value) || fontLibrary[0], [fontLibrary, value]);
  const sample = getFontPreviewLabel(previewText);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between rounded-2xl border border-zinc-300 bg-white px-4 py-4 text-left outline-none transition hover:border-zinc-400"
      >
        <div className="min-w-0">
          <div className="text-xs font-medium text-zinc-500">Odabrani font</div>
          <div className="truncate text-[18px] font-semibold text-zinc-900" style={{ fontFamily: selectedFont?.family || "inherit" }}>
            {selectedFont?.name || "Font"}
          </div>
          <div className="truncate text-[16px] text-zinc-600" style={{ fontFamily: selectedFont?.family || "inherit" }}>
            {sample}
          </div>
        </div>
        <div className="ml-3 text-zinc-400">▾</div>
      </button>

      {isOpen ? (
        <div className="absolute z-30 mt-2 max-h-[60vh] w-full overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-2 shadow-[0_18px_40px_rgba(0,0,0,0.12)]">
          {fontLibrary.map((font) => (
            <button
              key={font.id}
              type="button"
              onClick={() => {
                onChange(font.family);
                setIsOpen(false);
              }}
              className={`mb-2 w-full rounded-2xl border px-3 py-3.5 text-left last:mb-0 ${
                value === font.family ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50"
              }`}
            >
              <div className="truncate text-sm font-semibold" style={{ fontFamily: font.family }}>{font.name}</div>
              <div className={`mt-1 truncate text-xl ${value === font.family ? "text-white" : "text-zinc-800"}`} style={{ fontFamily: font.family }}>
                {sample}
              </div>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function ProductContent({ brandOptions, selectedBrand, setSelectedBrand, modelOptions, selectedModel, setSelectedModel }) {
  return (
    <div className="space-y-4">
      <div>
        <FieldLabel>Marka</FieldLabel>
        <select value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)} className="w-full rounded-2xl border border-zinc-300 px-4 py-4 text-[16px] outline-none focus:border-zinc-900">
          {brandOptions.map((brand) => <option key={brand} value={brand}>{brand}</option>)}
        </select>
      </div>
      <div>
        <FieldLabel>Model</FieldLabel>
        <select value={selectedModel} onChange={(e) => setSelectedModel(e.target.value)} className="w-full rounded-2xl border border-zinc-300 px-4 py-4 text-[16px] outline-none focus:border-zinc-900">
          {modelOptions.map((model) => <option key={model} value={model}>{model}</option>)}
        </select>
      </div>
    </div>
  );
}

function UploadContent({ onUpload, userImage, resetImage }) {
  return (
    <div className="space-y-4">
      <label className="flex min-h-[72px] cursor-pointer items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 px-4 py-5 text-center text-[16px] font-medium text-zinc-700 hover:border-zinc-400">
        Klikni ovdje i odaberi fotografiju
        <input type="file" accept="image/*" onChange={onUpload} className="hidden" />
      </label>
      <button type="button" onClick={resetImage} disabled={!userImage} className="w-full rounded-2xl border border-zinc-300 px-4 py-4 text-[16px] font-medium text-zinc-700 disabled:cursor-not-allowed disabled:opacity-50">
        Obriši sliku
      </button>
    </div>
  );
}

function EffectsContent({
  activeEffectsTab,
  setActiveEffectsTab,
  textInput,
  setTextInput,
  activeText,
  updateActiveText,
  fontLibrary,
  textFont,
  setTextFont,
  textColor,
  setTextColor,
  textSize,
  setTextSize,
  addTextLayer,
  removeActiveText,
  stickerOptions,
  addSticker,
  removeLastSticker,
  filters,
  filterId,
  applyFilter,
}) {
  const fontPreviewText = getFontPreviewLabel(textInput);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2 rounded-2xl bg-zinc-100 p-1.5">
        {[ ["text", "Tekst"], ["stickers", "Stickeri"], ["filters", "Filteri"] ].map(([key, label]) => (
          <button key={key} type="button" onClick={() => setActiveEffectsTab(key)} className={`rounded-2xl px-3 py-3.5 text-[15px] font-medium ${activeEffectsTab === key ? "bg-zinc-900 text-white" : "bg-transparent text-zinc-700"}`}>
            {label}
          </button>
        ))}
      </div>

      {activeEffectsTab === "text" && (
        <div className="space-y-4">
          <div>
            <FieldLabel>Tekst</FieldLabel>
            <textarea
              value={textInput}
              onChange={(e) => {
                setTextInput(e.target.value);
                if (activeText) updateActiveText({ text: e.target.value });
              }}
              rows={4}
              className="w-full rounded-2xl border border-zinc-300 px-4 py-4 text-[16px] outline-none focus:border-zinc-900"
              placeholder="Upiši tekst..."
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <FieldLabel>Font</FieldLabel>
              <span className="text-xs text-zinc-500">Prikaz: {fontPreviewText}</span>
            </div>
            <FontDropdown
              fontLibrary={fontLibrary}
              value={textFont}
              previewText={textInput}
              onChange={(family) => {
                setTextFont(family);
                if (activeText) updateActiveText({ fontFamily: family });
              }}
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <FieldLabel>Boja</FieldLabel>
              <input type="color" value={textColor} onChange={(e) => { setTextColor(e.target.value); if (activeText) updateActiveText({ color: e.target.value }); }} className="h-14 w-full rounded-2xl border border-zinc-300 px-2" />
            </div>
            <div>
              <FieldLabel>Veličina</FieldLabel>
              <input type="range" min="16" max="80" value={textSize} onChange={(e) => { const size = Number(e.target.value); setTextSize(size); if (activeText) updateActiveText({ fontSize: size }); }} className="mt-4 w-full accent-yellow-500" />
              <div className="mt-1 text-sm text-zinc-500">{textSize}px</div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button type="button" onClick={addTextLayer} className="flex min-h-[54px] items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-4 py-3 text-[16px] font-bold text-white">
              <Type className="h-4 w-4" /> Dodaj tekst
            </button>
            <button type="button" onClick={removeActiveText} disabled={!activeText} className="min-h-[54px] rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-[16px] font-bold text-red-700 disabled:cursor-not-allowed disabled:opacity-50">
              Obriši tekst
            </button>
          </div>
        </div>
      )}

      {activeEffectsTab === "stickers" && (
        <div className="space-y-4">
          <div className="grid grid-cols-4 gap-2">
            {stickerOptions.map((sticker, index) => (
              <button key={`${sticker}-${index}`} type="button" onClick={() => addSticker(sticker)} className="flex h-16 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-[30px] hover:border-zinc-300 hover:bg-white">
                {sticker}
              </button>
            ))}
          </div>
          <button type="button" onClick={removeLastSticker} disabled={!stickerOptions.length} className="w-full rounded-2xl border border-zinc-300 px-4 py-4 text-[16px] font-medium text-zinc-700 disabled:cursor-not-allowed disabled:opacity-50">
            Makni zadnji sticker
          </button>
        </div>
      )}

      {activeEffectsTab === "filters" && (
        <div className="grid gap-2">
          {filters.map((filter) => (
            <button key={filter.id} type="button" onClick={() => applyFilter(filter.id)} className={`flex min-h-[56px] items-center justify-between rounded-2xl border px-4 py-3 text-left text-[16px] ${filterId === filter.id ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-300 bg-white text-zinc-800"}`}>
              <span>{filter.label}</span>
              <Wand2 className="h-4 w-4" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function RightPanel(props) {
  const {
    activeStep, setActiveStep, activeEffectsTab, setActiveEffectsTab,
    selectedBrand, selectedModel, brandOptions = [], modelOptions = [], setSelectedBrand, setSelectedModel,
    onUpload, userImage, resetImage,
    textInput, setTextInput, textFont, setTextFont, textColor, setTextColor, textSize, setTextSize,
    addTextLayer, activeText, updateActiveText, removeActiveText,
    stickerOptions = [], addSticker, removeLastSticker,
    filters = [], filterId, applyFilter,
    note, setNote, addToCart, cartItems = [],
    isAdminMode, setIsAdminMode,
    newBrandName, setNewBrandName, addBrand, editBrandName, setEditBrandName, renameSelectedBrand, deleteCurrentBrand,
    newModelName, setNewModelName, addModel, editModelName, setEditModelName, renameSelectedModel,
    onAdminTemplateUpload, saveAdminSetup, deleteCurrentModel, brandCount = 0, modelCount = 0,
    fontLibrary = [], newFontName, setNewFontName, addAdminFont, onAdminFontUpload, removeAdminFont,
    newStickerValue, setNewStickerValue, addAdminSticker, removeAdminSticker,
  } = props;

  const [showAdminOptions, setShowAdminOptions] = useState(false);
  const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;
  const mobileTabs = [
    { id: "product", label: "Proizvod", icon: Smartphone },
    { id: "upload", label: "Slika", icon: ImageIcon },
    { id: "effects", label: "Tekst", icon: Type },
    { id: "note", label: "Napomena", icon: MessageSquare },
  ];

  const renderStepContent = (step) => {
    if (step === "product") return <ProductContent brandOptions={brandOptions} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} modelOptions={modelOptions} selectedModel={selectedModel} setSelectedModel={setSelectedModel} />;
    if (step === "upload") return <UploadContent onUpload={onUpload} userImage={userImage} resetImage={resetImage} />;
    if (step === "effects") return <EffectsContent activeEffectsTab={activeEffectsTab} setActiveEffectsTab={setActiveEffectsTab} textInput={textInput} setTextInput={setTextInput} activeText={activeText} updateActiveText={updateActiveText} fontLibrary={fontLibrary} textFont={textFont} setTextFont={setTextFont} textColor={textColor} setTextColor={setTextColor} textSize={textSize} setTextSize={setTextSize} addTextLayer={addTextLayer} removeActiveText={removeActiveText} stickerOptions={stickerOptions} addSticker={addSticker} removeLastSticker={removeLastSticker} filters={filters} filterId={filterId} applyFilter={applyFilter} />;
    if (step === "note") return <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={4} className="w-full rounded-2xl border border-zinc-300 px-4 py-4 text-[16px] outline-none focus:border-zinc-900" placeholder="Upiši napomenu uz narudžbu..." />;
    return null;
  };

  return (
    <aside className="space-y-3 sm:space-y-4">
      {isMobile ? (
        <div className="space-y-3">
          <div className="grid grid-cols-4 gap-2 rounded-[24px] border border-zinc-200 bg-white p-2 shadow-sm">
            {mobileTabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveStep(id)}
                className={`flex min-h-[76px] flex-col items-center justify-center gap-1 rounded-[18px] px-2 text-center ${activeStep === id ? "bg-zinc-900 text-white" : "bg-zinc-50 text-zinc-700"}`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-[12px] font-semibold leading-tight">{label}</span>
              </button>
            ))}
          </div>

          <ShellCard title={mobileTabs.find((tab) => tab.id === activeStep)?.label || "Korak"}>
            {renderStepContent(activeStep || "product")}
          </ShellCard>

          <div className="sticky bottom-3 z-20 rounded-[26px] border border-zinc-900 bg-zinc-900 p-1 shadow-[0_18px_40px_rgba(0,0,0,0.18)]">
            <button type="button" onClick={addToCart} className="flex min-h-[60px] w-full items-center justify-center gap-2 rounded-[22px] bg-zinc-900 px-4 py-4 text-[17px] font-semibold text-white">
              <ShoppingCart className="h-5 w-5" /> Dodaj u košaricu ({cartItems.length})
            </button>
          </div>

          <ShellCard
            title="Admin mode"
            action={<input type="checkbox" checked={isAdminMode} onChange={(e) => { setIsAdminMode(e.target.checked); if (!e.target.checked) setShowAdminOptions(false); }} className="h-5 w-5 accent-zinc-900" />}
          >
            {isAdminMode ? (
              <button type="button" onClick={() => setShowAdminOptions((prev) => !prev)} className="flex min-h-[56px] w-full items-center justify-between rounded-2xl border border-zinc-300 px-4 py-4 text-[16px] font-medium text-zinc-800 hover:bg-zinc-50">
                <span className="flex items-center gap-2"><Settings2 className="h-4 w-4" /> {showAdminOptions ? "Sakrij admin opcije" : "Prikaži admin opcije"}</span>
                {showAdminOptions ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
            ) : <div className="rounded-2xl bg-zinc-50 px-4 py-3 text-sm text-zinc-500">Admin opcije su isključene.</div>}
          </ShellCard>
        </div>
      ) : (
        <div className="space-y-3 sm:space-y-4">
          <StepSection icon={Smartphone} title="Proizvod" subtitle="Marka i model" active={activeStep === "product"} onClick={() => setActiveStep(activeStep === "product" ? "" : "product")}>{renderStepContent("product")}</StepSection>
          <StepSection icon={ImageIcon} title="Slika" subtitle="Učitaj fotografiju" active={activeStep === "upload"} onClick={() => setActiveStep(activeStep === "upload" ? "" : "upload")}>{renderStepContent("upload")}</StepSection>
          <StepSection icon={Type} title="Tekst i efekti" subtitle="Tekst, stickeri i filter" active={activeStep === "effects"} onClick={() => setActiveStep(activeStep === "effects" ? "" : "effects")}>{renderStepContent("effects")}</StepSection>
          <ShellCard title="Napomena" compact>{renderStepContent("note")}</ShellCard>
          <div className="sticky bottom-3 z-20 rounded-[26px] border border-zinc-900 bg-zinc-900 p-1 shadow-[0_18px_40px_rgba(0,0,0,0.18)] lg:static lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
            <button type="button" onClick={addToCart} className="flex min-h-[58px] w-full items-center justify-center gap-2 rounded-[22px] bg-zinc-900 px-4 py-4 text-[17px] font-semibold text-white">
              <ShoppingCart className="h-5 w-5" /> Dodaj u košaricu ({cartItems.length})
            </button>
          </div>
          <ShellCard title="Admin mode" action={<input type="checkbox" checked={isAdminMode} onChange={(e) => { setIsAdminMode(e.target.checked); if (!e.target.checked) setShowAdminOptions(false); }} className="h-5 w-5 accent-zinc-900" />}>
            {isAdminMode ? (
              <button type="button" onClick={() => setShowAdminOptions((prev) => !prev)} className="flex min-h-[54px] w-full items-center justify-between rounded-2xl border border-zinc-300 px-4 py-3.5 text-[15px] font-medium text-zinc-800 hover:bg-zinc-50">
                <span className="flex items-center gap-2"><Settings2 className="h-4 w-4" /> {showAdminOptions ? "Sakrij admin opcije" : "Prikaži admin opcije"}</span>
                {showAdminOptions ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
            ) : <div className="rounded-2xl bg-zinc-50 px-4 py-3 text-sm text-zinc-500">Admin opcije su isključene.</div>}
          </ShellCard>
        </div>
      )}

      {isAdminMode && showAdminOptions && (
        <ShellCard title="Admin opcije">
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3">
                <div className="text-xs uppercase tracking-[0.18em] text-zinc-400">Marke</div>
                <div className="mt-1 text-2xl font-bold text-zinc-900">{brandCount}</div>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3">
                <div className="text-xs uppercase tracking-[0.18em] text-zinc-400">Modeli u marki</div>
                <div className="mt-1 text-2xl font-bold text-zinc-900">{modelCount}</div>
              </div>
            </div>

            <div className="rounded-[24px] border border-zinc-200 p-4">
              <div className="mb-4 text-base font-semibold text-zinc-900">Uredi odabranu marku</div>
              <div className="space-y-3">
                <div>
                  <FieldLabel>Naziv marke</FieldLabel>
                  <input value={editBrandName} onChange={(e) => setEditBrandName(e.target.value)} placeholder="Naziv marke" className="w-full rounded-2xl border border-zinc-300 px-4 py-3 outline-none focus:border-zinc-900" />
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button type="button" onClick={renameSelectedBrand} className="rounded-2xl bg-zinc-900 px-4 py-3 text-white">Spremi naziv marke</button>
                  <button type="button" onClick={deleteCurrentBrand} className="rounded-2xl border border-red-300 px-4 py-3 text-red-600">Obriši marku</button>
                </div>
              </div>
            </div>

            <div className="rounded-[24px] border border-zinc-200 p-4">
              <div className="mb-4 text-base font-semibold text-zinc-900">Uredi odabrani model</div>
              <div className="space-y-3">
                <div>
                  <FieldLabel>Naziv modela</FieldLabel>
                  <input value={editModelName} onChange={(e) => setEditModelName(e.target.value)} placeholder="Naziv modela" className="w-full rounded-2xl border border-zinc-300 px-4 py-3 outline-none focus:border-zinc-900" />
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button type="button" onClick={renameSelectedModel} className="rounded-2xl bg-zinc-900 px-4 py-3 text-white">Spremi naziv modela</button>
                  <button type="button" onClick={deleteCurrentModel} className="rounded-2xl border border-red-300 px-4 py-3 text-red-600">Obriši model</button>
                </div>
              </div>
            </div>

            <div>
              <FieldLabel>Nova marka</FieldLabel>
              <div className="flex gap-2">
                <input value={newBrandName} onChange={(e) => setNewBrandName(e.target.value)} placeholder="npr. Samsung" className="min-w-0 flex-1 rounded-2xl border border-zinc-300 px-4 py-3 outline-none focus:border-zinc-900" />
                <button type="button" onClick={addBrand} className="rounded-2xl bg-zinc-900 px-4 py-3 text-white">Dodaj</button>
              </div>
            </div>
            <div>
              <FieldLabel>Novi model</FieldLabel>
              <div className="flex gap-2">
                <input value={newModelName} onChange={(e) => setNewModelName(e.target.value)} placeholder="npr. iPhone 15 Pro" className="min-w-0 flex-1 rounded-2xl border border-zinc-300 px-4 py-3 outline-none focus:border-zinc-900" />
                <button type="button" onClick={addModel} className="rounded-2xl bg-zinc-900 px-4 py-3 text-white">Dodaj</button>
              </div>
            </div>
            <div>
              <FieldLabel>PNG prazna maskica</FieldLabel>
              <input type="file" accept="image/png" onChange={onAdminTemplateUpload} className="block w-full rounded-2xl border border-zinc-300 px-4 py-3" />
            </div>
            <div>
              <FieldLabel>Dodaj font po nazivu</FieldLabel>
              <div className="flex gap-2">
                <input value={newFontName} onChange={(e) => setNewFontName(e.target.value)} placeholder="npr. Montserrat" className="min-w-0 flex-1 rounded-2xl border border-zinc-300 px-4 py-3 outline-none focus:border-zinc-900" />
                <button type="button" onClick={addAdminFont} className="rounded-2xl bg-zinc-900 px-4 py-3 text-white"><Plus className="h-4 w-4" /></button>
              </div>
            </div>
            <div>
              <FieldLabel>Instaliraj font datoteku</FieldLabel>
              <input type="file" accept=".ttf,.otf,.woff,.woff2" onChange={onAdminFontUpload} className="block w-full rounded-2xl border border-zinc-300 px-4 py-3" />
            </div>
            <div>
              <FieldLabel>Dostupni fontovi</FieldLabel>
              <div className="flex max-h-48 flex-wrap gap-2 overflow-y-auto rounded-2xl border border-zinc-200 p-3">
                {fontLibrary.map((font) => (
                  <button key={font.id} type="button" onClick={() => removeAdminFont(font.id)} className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-sm text-zinc-700 hover:border-red-200 hover:bg-red-50 hover:text-red-600" style={{ fontFamily: font.family }}>
                    {font.name}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <FieldLabel>Dodaj sticker</FieldLabel>
              <div className="flex gap-2">
                <input value={newStickerValue} onChange={(e) => setNewStickerValue(e.target.value)} placeholder="npr. ✨" className="min-w-0 flex-1 rounded-2xl border border-zinc-300 px-4 py-3 outline-none focus:border-zinc-900" />
                <button type="button" onClick={addAdminSticker} className="rounded-2xl bg-zinc-900 px-4 py-3 text-white"><Sticker className="h-4 w-4" /></button>
              </div>
            </div>
            <div>
              <FieldLabel>Dostupni stickeri</FieldLabel>
              <div className="flex flex-wrap gap-2 rounded-2xl border border-zinc-200 p-3">
                {stickerOptions.length ? stickerOptions.map((sticker, index) => <button key={`${sticker}-admin-${index}`} type="button" onClick={() => removeAdminSticker(sticker)} className="flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-xl hover:border-red-200 hover:bg-red-50">{sticker}</button>) : <div className="text-sm text-zinc-500">Nema stickera.</div>}
              </div>
            </div>
            <div>
              <button type="button" onClick={saveAdminSetup} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-4 py-3 text-white"><Save className="h-4 w-4" /> Spremi sve admin postavke</button>
            </div>
          </div>
        </ShellCard>
      )}
    </aside>
  );
}
