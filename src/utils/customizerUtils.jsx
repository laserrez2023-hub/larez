import React from "react";
import {
  Upload,
  RotateCcw,
  Type,
  Sticker,
  Wand2,
  ShoppingCart,
  Save,
  Plus,
  Palette,
  ChevronRight,
  Check,
} from "lucide-react";

function SoftCard({ title, right, children }) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-500">{title}</h3>
        {right}
      </div>
      {children}
    </div>
  );
}

export default function RightPanel({
  activeStep,
  activeEffectsTab,
  setActiveEffectsTab,
  selectedBrand,
  selectedModel,
  brandOptions,
  modelOptions,
  setSelectedBrand,
  setSelectedModel,
  onUpload,
  userImage,
  resetImage,
  textInput,
  setTextInput,
  textFont,
  setTextFont,
  textColor,
  setTextColor,
  textSize,
  setTextSize,
  addTextLayer,
  activeText,
  updateActiveText,
  removeActiveText,
  stickerOptions,
  addSticker,
  removeLastSticker,
  filters,
  filterId,
  applyFilter,
  note,
  setNote,
  addToCart,
  cartItems,
  isAdminMode,
  setIsAdminMode,
  newBrandName,
  setNewBrandName,
  addBrand,
  newModelName,
  setNewModelName,
  addModel,
  onAdminTemplateUpload,
  currentModel,
  printRect,
  saveAdminSetup,
  deleteCurrentModel,
  fontOptions,
  newFontName,
  setNewFontName,
  addAdminFont,
  removeAdminFont,
  newStickerValue,
  setNewStickerValue,
  addAdminSticker,
  removeAdminSticker,
}) {
  return (
    <aside className="space-y-4">
      <SoftCard
        title={activeStep === "product" ? "Proizvod" : activeStep === "upload" ? "Učitaj sliku" : "Tekst i efekti"}
        right={<div className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-700">{activeStep}</div>}
      >
        {activeStep === "product" && (
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-700">Marka</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-yellow-500"
              >
                {brandOptions.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-700">Model</label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-yellow-500"
              >
                {modelOptions.map((model) => (
                  <option key={model} value={model}>
                    {model}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {activeStep === "upload" && (
          <div className="space-y-4">
            <label className="flex cursor-pointer items-center justify-center gap-3 rounded-[24px] border-2 border-dashed border-zinc-300 bg-zinc-50 px-4 py-5 text-sm font-bold text-zinc-800 hover:border-yellow-500">
              <div className="rounded-2xl bg-zinc-900 p-2.5 text-white">
                <Upload className="h-4 w-4" />
              </div>
              Učitaj svoju sliku
              <input type="file" accept="image/*" onChange={onUpload} className="hidden" />
            </label>

            <button
              onClick={resetImage}
              disabled={!userImage}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-zinc-300 px-4 py-3 text-sm font-bold text-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RotateCcw className="h-4 w-4" />
              Reset slike
            </button>
          </div>
        )}

        {activeStep === "effects" && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2 rounded-2xl bg-zinc-100 p-1">
              <button
                onClick={() => setActiveEffectsTab("text")}
                className={`rounded-2xl px-3 py-2 text-sm font-bold ${activeEffectsTab === "text" ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500"}`}
              >
                Tekst
              </button>
              <button
                onClick={() => setActiveEffectsTab("stickers")}
                className={`rounded-2xl px-3 py-2 text-sm font-bold ${activeEffectsTab === "stickers" ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500"}`}
              >
                Stickeri
              </button>
              <button
                onClick={() => setActiveEffectsTab("filters")}
                className={`rounded-2xl px-3 py-2 text-sm font-bold ${activeEffectsTab === "filters" ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500"}`}
              >
                Filteri
              </button>
            </div>

            {activeEffectsTab === "text" && (
              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-zinc-700">Tekst</label>
                  <textarea
                    value={textInput}
                    onChange={(e) => {
                      setTextInput(e.target.value);
                      if (activeText) updateActiveText({ text: e.target.value });
                    }}
                    rows={4}
                    placeholder="Upiši tekst za maskicu"
                    className="w-full resize-none rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-yellow-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-zinc-700">Font</label>
                  <select
                    value={textFont}
                    onChange={(e) => {
                      setTextFont(e.target.value);
                      if (activeText) updateActiveText({ fontFamily: e.target.value });
                    }}
                    className="w-full rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-yellow-500"
                  >
                    {fontOptions.map((font) => (
                      <option key={font} value={font}>
                        {font}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-zinc-700">Boja</label>
                    <input
                      type="color"
                      value={textColor}
                      onChange={(e) => {
                        setTextColor(e.target.value);
                        if (activeText) updateActiveText({ color: e.target.value });
                      }}
                      className="h-12 w-full rounded-2xl border border-zinc-300 bg-white p-1"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-zinc-700">Veličina</label>
                    <input
                      type="range"
                      min="16"
                      max="80"
                      value={textSize}
                      onChange={(e) => {
                        const size = Number(e.target.value);
                        setTextSize(size);
                        if (activeText) updateActiveText({ fontSize: size });
                      }}
                      className="mt-3 w-full accent-yellow-500"
                    />
                    <div className="mt-1 text-xs text-zinc-500">{textSize}px</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={addTextLayer}
                    className="flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-4 py-3 text-sm font-bold text-white"
                  >
                    <Type className="h-4 w-4" />
                    Dodaj tekst
                  </button>
                  <button
                    onClick={removeActiveText}
                    disabled={!activeText}
                    className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Obriši tekst
                  </button>
                </div>
              </div>
            )}

            {activeEffectsTab === "stickers" && (
              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-2">
                  {stickerOptions.map((sticker) => (
                    <button
                      key={sticker}
                      onClick={() => addSticker(sticker)}
                      className="rounded-2xl border border-zinc-300 bg-white px-3 py-3 text-2xl hover:bg-zinc-50"
                    >
                      {sticker}
                    </button>
                  ))}
                </div>

                <button
                  onClick={removeLastSticker}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-zinc-300 px-4 py-3 text-sm font-bold text-zinc-700"
                >
                  <Sticker className="h-4 w-4" />
                  Obriši zadnji sticker
                </button>
              </div>
            )}

            {activeEffectsTab === "filters" && (
              <div className="grid grid-cols-2 gap-2">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => applyFilter(filter.id)}
                    className={`rounded-2xl border px-4 py-3 text-sm font-bold ${
                      filterId === filter.id
                        ? "border-yellow-500 bg-yellow-50 text-yellow-700"
                        : "border-zinc-300 bg-white text-zinc-700"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </SoftCard>

      <SoftCard title="Napomena uz narudžbu" right={<Palette className="h-4 w-4 text-zinc-400" />}>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={4}
          placeholder="Npr. želim zlatni natpis, ime Ivan, drugačiji raspored..."
          className="w-full resize-none rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-yellow-500"
        />
      </SoftCard>

      <SoftCard title="Dodaj u košaricu" right={<ShoppingCart className="h-4 w-4 text-zinc-400" />}>
        <div className="space-y-3">
          <button
            onClick={addToCart}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#18a63e] px-4 py-3.5 text-sm font-black text-white hover:opacity-95"
          >
            Dodaj u košaricu
            <ChevronRight className="h-4 w-4" />
          </button>

          <div className="rounded-2xl bg-zinc-50 p-3 text-sm text-zinc-600">
            U košarici: <span className="font-bold text-zinc-900">{cartItems.length}</span>
          </div>
        </div>
      </SoftCard>

      <SoftCard
        title="Admin"
        right={
          <button
            onClick={() => setIsAdminMode((v) => !v)}
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              isAdminMode ? "bg-emerald-100 text-emerald-700" : "bg-zinc-100 text-zinc-600"
            }`}
          >
            {isAdminMode ? "Uključen" : "Isključen"}
          </button>
        }
      >
        {isAdminMode ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3">
              <input
                value={newBrandName}
                onChange={(e) => setNewBrandName(e.target.value)}
                placeholder="Nova marka"
                className="rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-yellow-500"
              />

              <button onClick={addBrand} className="rounded-2xl bg-zinc-900 px-4 py-3 text-sm font-bold text-white">
                <span className="inline-flex items-center gap-2"><Plus className="h-4 w-4" />Dodaj marku</span>
              </button>

              <input
                value={newModelName}
                onChange={(e) => setNewModelName(e.target.value)}
                placeholder="Novi model"
                className="rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-yellow-500"
              />

              <button onClick={addModel} className="rounded-2xl bg-zinc-900 px-4 py-3 text-sm font-bold text-white">
                <span className="inline-flex items-center gap-2"><Plus className="h-4 w-4" />Dodaj model</span>
              </button>
            </div>

            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-zinc-300 bg-zinc-50 px-4 py-4 text-sm font-bold text-zinc-700 hover:border-yellow-500">
              <Upload className="h-4 w-4" />
              Učitaj praznu PNG maskicu
              <input type="file" accept="image/png" onChange={onAdminTemplateUpload} className="hidden" />
            </label>

            <div className="rounded-2xl bg-zinc-50 p-3 text-xs text-zinc-600">
              <div><strong>Frame:</strong> {currentModel.frameWidth} × {currentModel.frameHeight}</div>
              <div><strong>Print:</strong> {printRect.width} × {printRect.height}</div>
              <div className="mt-2 text-[11px] text-zinc-500">Admin ostaje aktivan. Sprema se u localStorage dok radiš testiranje.</div>
            </div>

            <div className="rounded-2xl border border-zinc-200 p-3">
              <div className="mb-3 text-sm font-bold text-zinc-800">Fontovi</div>
              <div className="flex gap-2">
                <input
                  value={newFontName}
                  onChange={(e) => setNewFontName(e.target.value)}
                  placeholder="Dodaj novi font"
                  className="flex-1 rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-yellow-500"
                />
                <button onClick={addAdminFont} className="rounded-2xl bg-zinc-900 px-4 py-3 text-sm font-bold text-white">
                  Dodaj
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {fontOptions.map((font) => (
                  <button
                    key={font}
                    onClick={() => removeAdminFont(font)}
                    className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs font-medium text-zinc-700"
                  >
                    {font} ×
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 p-3">
              <div className="mb-3 text-sm font-bold text-zinc-800">Stickeri</div>
              <div className="flex gap-2">
                <input
                  value={newStickerValue}
                  onChange={(e) => setNewStickerValue(e.target.value)}
                  placeholder="Dodaj sticker ili emoji"
                  className="flex-1 rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-yellow-500"
                />
                <button onClick={addAdminSticker} className="rounded-2xl bg-zinc-900 px-4 py-3 text-sm font-bold text-white">
                  Dodaj
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {stickerOptions.map((sticker) => (
                  <button
                    key={sticker}
                    onClick={() => removeAdminSticker(sticker)}
                    className="rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-lg"
                  >
                    {sticker}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button onClick={saveAdminSetup} className="rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white">
                <span className="inline-flex items-center gap-2"><Save className="h-4 w-4" />Spremi</span>
              </button>

              <button
                onClick={deleteCurrentModel}
                className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700"
              >
                Obriši model
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl bg-zinc-50 p-4 text-sm text-zinc-500">Admin dio je skriven, ali i dalje postoji u kodu.</div>
        )}
      </SoftCard>

      <SoftCard title="Brzi pregled" right={<Check className="h-4 w-4 text-zinc-400" />}>
        <div className="space-y-2 text-sm text-zinc-600">
          <div>• veliki fiksni preview u sredini</div>
          <div>• lijevi koraci kao na uzoru</div>
          <div>• desni panel za uređivanje</div>
          <div>• radi za desktop i mobitel</div>
        </div>
      </SoftCard>
    </aside>
  );
}
export const DEFAULT_CATALOG = {
  brands: [],
  models: [],
  caseTypes: [],
  colors: [],
  stickers: [],
  fonts: [],
};