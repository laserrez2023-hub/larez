import React from "react";
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  RotateCw,
  Undo2,
  Redo2,
  Trash2,
} from "lucide-react";

function ToolbarButton({ onClick, title, children, disabled = false, danger = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      disabled={disabled}
      className={`flex items-center justify-center rounded-2xl border transition ${
        danger
          ? "border-red-200 bg-red-50 text-red-600"
          : "border-zinc-200 bg-white text-zinc-700"
      } ${disabled ? "cursor-not-allowed opacity-35" : "shadow-[0_8px_20px_rgba(0,0,0,0.08)] active:scale-[0.98]"} h-12 w-12 sm:h-14 sm:w-14`}
    >
      {children}
    </button>
  );
}

function EditingToolbar({
  mobile = false,
  hasSelection,
  resizeActiveLayer,
  rotateActiveLayer,
  undoAction,
  redoAction,
  removeActiveSelection,
}) {
  const wrapClass = mobile
    ? "flex items-center justify-center gap-2 rounded-[24px] border border-zinc-200 bg-white/95 p-2 shadow-[0_14px_34px_rgba(0,0,0,0.14)] backdrop-blur"
    : "flex flex-col items-center gap-3 rounded-[28px] border border-zinc-200 bg-white/95 p-3 shadow-[0_18px_36px_rgba(0,0,0,0.10)] backdrop-blur";

  return (
    <div className={wrapClass}>
      {!mobile ? <div className="px-1 text-[10px] font-bold uppercase tracking-[0.28em] text-zinc-400">Alati</div> : null}
      <ToolbarButton title="Povećaj" onClick={() => resizeActiveLayer(1)}>
        <ZoomIn className="h-5 w-5" />
      </ToolbarButton>
      <ToolbarButton title="Smanji" onClick={() => resizeActiveLayer(-1)}>
        <ZoomOut className="h-5 w-5" />
      </ToolbarButton>
      <ToolbarButton title="Rotiraj lijevo" onClick={() => rotateActiveLayer(-5)} disabled={!hasSelection}>
        <RotateCcw className="h-5 w-5" />
      </ToolbarButton>
      <ToolbarButton title="Rotiraj desno" onClick={() => rotateActiveLayer(5)} disabled={!hasSelection}>
        <RotateCw className="h-5 w-5" />
      </ToolbarButton>
      <ToolbarButton title="Poništi" onClick={undoAction}>
        <Undo2 className="h-5 w-5" />
      </ToolbarButton>
      <ToolbarButton title="Vrati" onClick={redoAction}>
        <Redo2 className="h-5 w-5" />
      </ToolbarButton>
      <ToolbarButton title="Obriši odabrano" onClick={removeActiveSelection} disabled={!hasSelection} danger>
        <Trash2 className="h-5 w-5" />
      </ToolbarButton>
    </div>
  );
}

export default function PreviewPanel({
  selectedBrand,
  selectedModel,
  currentModel,
  previewScale,
  userImage,
  solidMaskImage,
  imgState,
  currentFilter,
  textItems = [],
  stickers = [],
  activeTextId,
  activeStickerId,
  activeSelectionType,
  onImagePointerDown,
  onImagePointerMove,
  onImagePointerUp,
  onLayerPointerMove,
  onLayerPointerUp,
  startLayerDrag,
  selectText,
  selectSticker,
  selectImage,
  syncEditorFromText,
  resizeActiveLayer,
  rotateActiveLayer,
  undoAction,
  redoAction,
  removeActiveSelection,
}) {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;
  const effectiveScale = isMobile ? Math.max(previewScale * 1.22, 1.06) : previewScale;

  const previewBoxStyle = {
    width: currentModel.frameWidth * effectiveScale,
    height: currentModel.frameHeight * effectiveScale,
    maxWidth: "100%",
    maxHeight: isMobile ? "72vh" : "76vh",
  };

  const imageStyle = {
    left: imgState.x * effectiveScale,
    top: imgState.y * effectiveScale,
    width: imgState.naturalWidth * imgState.scale * effectiveScale,
    height: imgState.naturalHeight * imgState.scale * effectiveScale,
    transform: `rotate(${imgState.rotation}deg)`,
    transformOrigin: "center center",
    objectFit: "cover",
    userSelect: "none",
    WebkitUserDrag: "none",
    pointerEvents: "none",
    filter: currentFilter?.css || "none",
  };

  const hasSelection = Boolean(activeSelectionType);

  return (
    <section className="overflow-hidden rounded-[26px] border border-zinc-200 bg-white shadow-[0_8px_32px_rgba(0,0,0,0.06)] sm:rounded-[32px]">
      <div className="border-b border-zinc-200 bg-white px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-zinc-400">Live preview</div>
            <h2 className="mt-1 truncate text-[18px] font-bold tracking-tight text-zinc-900 sm:text-2xl">
              {selectedBrand} • {selectedModel}
            </h2>
          </div>
          <div className="hidden rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-semibold text-zinc-600 lg:block">
            Premium prikaz
          </div>
        </div>
      </div>

      <div className="bg-[#f7f7f8] p-2 sm:p-5 lg:p-6">
        <div className="rounded-[24px] border border-zinc-200 bg-gradient-to-b from-[#f2f2f3] to-[#ececed] p-2 sm:rounded-[30px] sm:p-5">
          <div className="relative flex min-h-[420px] items-center justify-center rounded-[24px] border border-zinc-200 bg-[#e9e9ea] px-2 pb-24 pt-3 sm:min-h-[720px] sm:rounded-[28px] sm:p-5 sm:pl-24">
            <div className="hidden sm:block absolute left-4 top-1/2 z-20 -translate-y-1/2 lg:left-5">
              <EditingToolbar
                hasSelection={hasSelection}
                resizeActiveLayer={resizeActiveLayer}
                rotateActiveLayer={rotateActiveLayer}
                undoAction={undoAction}
                redoAction={redoAction}
                removeActiveSelection={removeActiveSelection}
              />
            </div>

            <div className="flex min-h-[360px] min-w-0 flex-1 items-center justify-center rounded-[24px] px-0 py-2 sm:min-h-[660px] sm:rounded-[28px]">
              <div
                className="relative overflow-hidden rounded-[34px] bg-white shadow-[0_24px_70px_rgba(0,0,0,0.10)] sm:rounded-[48px]"
                style={previewBoxStyle}
              >
                {!currentModel.templateUrl ? (
                  <div className="absolute inset-0 flex items-center justify-center p-8 text-center text-sm text-zinc-400">
                    U admin modu učitaj praznu PNG maskicu za ovaj model.
                  </div>
                ) : null}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/8 to-transparent sm:h-20" />

                {userImage && solidMaskImage ? (
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{
                      WebkitMaskImage: `url(${solidMaskImage})`,
                      maskImage: `url(${solidMaskImage})`,
                      WebkitMaskSize: "contain",
                      maskSize: "contain",
                      WebkitMaskRepeat: "no-repeat",
                      maskRepeat: "no-repeat",
                      WebkitMaskPosition: "center",
                      maskPosition: "center",
                      cursor: "grab",
                      touchAction: "none",
                      outline: activeSelectionType === "image" ? "2px solid rgba(234,179,8,0.85)" : "none",
                      outlineOffset: activeSelectionType === "image" ? -2 : 0,
                    }}
                    onPointerDown={onImagePointerDown}
                    onPointerMove={onImagePointerMove}
                    onPointerUp={onImagePointerUp}
                    onPointerLeave={onImagePointerUp}
                    onClick={selectImage}
                  >
                    <img src={userImage} alt="Dizajn" className="absolute max-w-none" style={imageStyle} draggable={false} />
                  </div>
                ) : null}

                {textItems.map((item) => {
                  const isActive = activeTextId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="absolute z-20 select-none"
                      style={{
                        left: item.x * effectiveScale,
                        top: item.y * effectiveScale,
                        fontFamily: item.fontFamily,
                        color: item.color,
                        fontSize: item.fontSize * effectiveScale,
                        fontWeight: item.fontWeight,
                        fontStyle: item.fontStyle,
                        textAlign: item.textAlign,
                        transform: `rotate(${item.rotation || 0}deg)`,
                        transformOrigin: "center center",
                        cursor: "grab",
                        lineHeight: 1.1,
                        padding: "4px 6px",
                        borderRadius: 12,
                        border: isActive ? "1.5px dashed rgba(234,179,8,0.95)" : "1.5px solid transparent",
                        background: "transparent",
                        boxShadow: "none",
                        touchAction: "none",
                        whiteSpace: "pre-wrap",
                      }}
                      onPointerDown={(e) => startLayerDrag(e, item.id, "text")}
                      onPointerMove={onLayerPointerMove}
                      onPointerUp={onLayerPointerUp}
                      onPointerLeave={onLayerPointerUp}
                      onClick={(e) => {
                        e.stopPropagation();
                        selectText(item.id);
                        syncEditorFromText(item);
                      }}
                    >
                      {item.text}
                    </div>
                  );
                })}

                {stickers.map((item) => {
                  const isActive = activeStickerId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="absolute z-20 flex select-none items-center justify-center"
                      style={{
                        left: item.x * effectiveScale,
                        top: item.y * effectiveScale,
                        fontSize: item.size * effectiveScale,
                        transform: `rotate(${item.rotation || 0}deg)`,
                        transformOrigin: "center center",
                        cursor: "grab",
                        width: item.size * effectiveScale,
                        height: item.size * effectiveScale,
                        borderRadius: 24,
                        border: isActive ? "2px solid rgba(234,179,8,0.95)" : "2px solid transparent",
                        background: isActive ? "rgba(255,255,255,0.32)" : "transparent",
                        boxShadow: isActive ? "0 14px 28px rgba(0,0,0,0.12)" : "none",
                        touchAction: "none",
                      }}
                      onPointerDown={(e) => startLayerDrag(e, item.id, "sticker")}
                      onPointerMove={onLayerPointerMove}
                      onPointerUp={onLayerPointerUp}
                      onPointerLeave={onLayerPointerUp}
                      onClick={(e) => {
                        e.stopPropagation();
                        selectSticker(item.id);
                      }}
                    >
                      {item.content || item.value}
                    </div>
                  );
                })}

                {currentModel.templateUrl ? (
                  <img src={currentModel.templateUrl} alt="Maskica" className="pointer-events-none absolute inset-0 h-full w-full object-contain" draggable={false} />
                ) : null}
              </div>
            </div>

            <div className="absolute inset-x-3 bottom-3 z-20 sm:hidden">
              <EditingToolbar
                mobile
                hasSelection={hasSelection}
                resizeActiveLayer={resizeActiveLayer}
                rotateActiveLayer={rotateActiveLayer}
                undoAction={undoAction}
                redoAction={redoAction}
                removeActiveSelection={removeActiveSelection}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
