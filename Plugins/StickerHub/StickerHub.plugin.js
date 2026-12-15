/**
 * @name StickerHub
 * @version 1.0.0
 * @author OmenOfTheRaven
 * @description One picker for the stickers, emojis and GIFs of every server you’re in, usable without Nitro. Favorite, hide and reorder packs, and send them anywhere.
 */

// =============================================================================
// Internationalization (English / Spanish)
// =============================================================================

const MESSAGES = Object.freeze({
	en: Object.freeze({
		removeFromMine: "Remove from my {type}s",
		saveItem: "Save {type}",
		saveToMyStickers: "Save to my stickers",
		removeFromMyStickers: "Remove from my stickers",
		saved: "\"{name}\" saved",
		saveFailed: "Couldn't save the {type}",
		noGifButton: "Discord's GIF button wasn't found in this channel.",
		noNativeButton: "The original button wasn't found in this channel.",
		importError: "Import failed: {error}",
		noFavoritesShown: "The picker showed no favorites. Categories seen: {labels}.",
		pickerNotOpened: "Discord's picker didn't open or its categories weren't recognized.",
		moved: "\"{name}\" moved to {target}",
		dropped: "\"{name}\" removed from the local copy",
		moveToServer: "Move to its server",
		removeLocal: "Remove from local copy",
		misc: "Misc",
		performance: "Performance",
		loadingMode: "Loading",
		loadVisible: "Visible only",
		loadAll: "Everything",
		loadingHint: "\"Visible only\" is faster with big collections.",
		tabSend: "Sending",
		tabPanel: "Panel",
		tabChat: "Chat",
		sendSize: "Send size",
		sendSizeHint: "Only when sent as an image (URL).",
		columns: "Columns",
		automatic: "Automatic",
		preview: "Preview",
		enlargeOnHover: "Enlarge on hover",
		position: "Position",
		inCorner: "In the corner",
		atCursor: "At the cursor",
		favorites: "Favorites",
		reimport: "Import again",
		confirmReimport: "The list will be erased. Sure?",
		buttons: "Buttons",
		replaceDiscord: "Replace Discord's",
		icons: "Icons",
		iconsDiscord: "Filled",
		iconsPlugin: "Outlined",
		outline: "Outline",
		markMissing: "Mark ones I don't have",
		color: "Color",
		settings: "Settings",
		searchGifs: "Search GIFs",
		searchEmoji: "Find the perfect emoji",
		searchSticker: "Find the perfect sticker",
		embedAllowed: "You can send links with previews (embeds) in this channel",
		embedDenied: "No permission to embed links here: the URL will be sent without a preview",
		embedModalTitle: "No permission to embed links",
		embedSendAnyway: "Send it anyway?",
		yes: "Yes",
		no: "No",
		dontShowAgain: "Don't show this again",
		links: "Links",
		warnNoEmbed: "Warn when links can't embed",
		embedWarning: "You don't have permission to embed links here, so the URL will show without a preview.",
		embedReasonLevel: "Some servers unlock it as you level up by chatting.",
		embedReasonMute: "Some may also mute you for a while as an anti-bot measure.",
		groupedOn: "Grouped search: all results together (click to show them per server)",
		groupedOff: "Search per server (click to group all results in one list)",
		done: "Done",
		edit: "Edit",
		editTitle: "Hide and reorder packs and their content",
		followsCursor: "Follows the cursor",
		positionLocked: "Position locked",
		dragToMove: "Drag it to move",
		unlock: "Unlock",
		lock: "Lock",
		modeCursor: "Mode: cursor",
		modeCorner: "Mode: corner",
		automaticPosition: "Automatic",
		editHelp: "Edit mode · drag to reorder · double click = to the top · Hide removes the pack from the panel",
		clickHelp: "Click = send · Shift+click = insert",
		favoriteHelp: " · ★ = favorite",
		recent: "Recent",
		discordFavorites: "Discord favorites",
		mostUsed: "Most used",
		results: "Results",
		trending: "Trending",
		currentServer: "current server",
		toTop: "To the top",
		moveUp: "Move up",
		moveDown: "Move down",
		show: "Show",
		hide: "Hide",
		showInPanel: "Show in panel",
		hideFromPanel: "Hide from panel",
		emptyFavorites: "Press the ★ on any {type} to add it to favorites.",
		removeFavorite: "Remove from favorites",
		addFavorite: "Add to favorites",
		importFromDiscord: "Import from Discord",
		noMoreStickers: "No more stickers match.",
		noCopiedStickers: "No server stickers copied yet. Open Discord's picker in a channel where you can use stickers: they are copied automatically and will show up here.",
		recentGlobal: "Recent (global)",
		recentIn: "Recent in {server}",
		mostUsedGlobal: "Most used (global)",
		mostUsedIn: "Most used in {server}",
		loading: "Loading...",
		gifSearchFailed: "Couldn't reach Discord's search. Your favorites and recent ones still work.",
		noResults: "No results.",
		addByUrl: "Add by image URL (https://...)",
		add: "Add",
		invalidUrl: "Invalid URL",
		alreadyExists: "Already exists",
		inserted: "Inserted, press Enter to send",
		sendFailedCopied: "Couldn't send. URL copied to the clipboard (Ctrl+V)",
		sendFailed: "Couldn't send or copy",
		counts: "{total} items copied · {servers} servers",
	}),
	es: Object.freeze({
		removeFromMine: "Quitar de mis {type}s",
		saveItem: "Guardar {type}",
		saveToMyStickers: "Guardar en mis stickers",
		removeFromMyStickers: "Quitar de mis stickers",
		saved: "\"{name}\" guardado",
		saveFailed: "No se pudo guardar el {type}",
		noGifButton: "No encontré el botón de GIFs de Discord en este canal.",
		noNativeButton: "No encontré el botón original en este canal.",
		importError: "Error al importar: {error}",
		noFavoritesShown: "El selector no mostró favoritos. Categorías vistas: {labels}.",
		pickerNotOpened: "El selector de Discord no llegó a abrirse o no reconocí sus categorías.",
		moved: "\"{name}\" movido a {target}",
		dropped: "\"{name}\" quitado de la copia local",
		moveToServer: "Mover a su servidor",
		removeLocal: "Quitar de la copia local",
		misc: "Varios",
		performance: "Rendimiento",
		loadingMode: "Carga",
		loadVisible: "Solo visible",
		loadAll: "Todo",
		loadingHint: "\"Solo visible\" va más rápido con colecciones grandes.",
		tabSend: "Envío",
		tabPanel: "Panel",
		tabChat: "Chat",
		sendSize: "Tamaño al enviar",
		sendSizeHint: "Solo cuando se envía como imagen (URL).",
		columns: "Columnas",
		automatic: "Automático",
		preview: "Vista previa",
		enlargeOnHover: "Ampliar al pasar el cursor",
		position: "Posición",
		inCorner: "En la esquina",
		atCursor: "En el cursor",
		favorites: "Favoritos",
		reimport: "Volver a importar",
		confirmReimport: "Se borrará la lista. ¿Seguro?",
		buttons: "Botones",
		replaceDiscord: "Reemplazar los de Discord",
		icons: "Iconos",
		iconsDiscord: "Rellenos",
		iconsPlugin: "De línea",
		outline: "Contorno",
		markMissing: "Marcar los que no tengo",
		color: "Color",
		settings: "Ajustes",
		searchGifs: "Buscar GIFs",
		searchEmoji: "Buscar el emoji perfecto",
		searchSticker: "Buscar el sticker perfecto",
		embedAllowed: "Puedes enviar enlaces con vista previa (embeds) en este canal",
		embedDenied: "Sin permiso para incrustar enlaces aquí: la URL se enviará sin vista previa",
		embedModalTitle: "Sin permiso para incrustar enlaces",
		embedSendAnyway: "¿Deseas enviarlo de todos modos?",
		yes: "Sí",
		no: "No",
		dontShowAgain: "No volver a mostrar",
		links: "Enlaces",
		warnNoEmbed: "Avisar si no se pueden incrustar enlaces",
		embedWarning: "No tienes permiso para incrustar enlaces aquí, así que la URL se verá sin vista previa.",
		embedReasonLevel: "Algunos servidores lo desbloquean al subir de nivel conversando.",
		embedReasonMute: "Otros podrían silenciarte un tiempo como medida anti-bots.",
		groupedOn: "Búsqueda agrupada: todos los resultados juntos (clic para verlos por servidor)",
		groupedOff: "Búsqueda por servidor (clic para agrupar todos los resultados en una lista)",
		done: "Listo",
		edit: "Editar",
		editTitle: "Ocultar y ordenar paquetes y su contenido",
		followsCursor: "Sigue al cursor",
		positionLocked: "Posición bloqueada",
		dragToMove: "Arrástrala para moverla",
		unlock: "Desbloquear",
		lock: "Bloquear",
		modeCursor: "Modo: cursor",
		modeCorner: "Modo: esquina",
		automaticPosition: "Automática",
		editHelp: "Modo edición · arrastra para ordenar · doble clic = al principio · Ocultar quita el paquete del panel",
		clickHelp: "Clic = enviar · Shift+clic = insertar",
		favoriteHelp: " · ★ = favorito",
		recent: "Recientes",
		discordFavorites: "Favoritos de Discord",
		mostUsed: "Más usados",
		results: "Resultados",
		trending: "Tendencias",
		currentServer: "servidor actual",
		toTop: "Al principio",
		moveUp: "Subir",
		moveDown: "Bajar",
		show: "Mostrar",
		hide: "Ocultar",
		showInPanel: "Mostrar en el panel",
		hideFromPanel: "Ocultar del panel",
		emptyFavorites: "Pulsa la ★ de cualquier {type} para añadirlo a favoritos.",
		removeFavorite: "Quitar de favoritos",
		addFavorite: "Añadir a favoritos",
		importFromDiscord: "Importar de Discord",
		noMoreStickers: "No hay más stickers que coincidan.",
		noCopiedStickers: "Aún no hay stickers de servidores copiados. Abre el selector de Discord en un canal donde sí puedas usar stickers: se copian solos y aparecerán aquí.",
		recentGlobal: "Recientes (global)",
		recentIn: "Recientes en {server}",
		mostUsedGlobal: "Más usados (global)",
		mostUsedIn: "Más usados en {server}",
		loading: "Cargando...",
		gifSearchFailed: "No se pudo consultar el buscador de Discord. Tus favoritos y recientes siguen funcionando.",
		noResults: "Sin resultados.",
		addByUrl: "Añadir por URL de imagen (https://...)",
		add: "Añadir",
		invalidUrl: "URL no válida",
		alreadyExists: "Ya existe",
		inserted: "Insertado, pulsa Enter para enviar",
		sendFailedCopied: "No se pudo enviar. URL copiada al portapapeles (Ctrl+V)",
		sendFailed: "No se pudo enviar ni copiar",
		counts: "{total} elementos copiados · {servers} servidores",
	}),
});

/**
 * Builds a translator. The locale is read on every call, so a language change
 * applies the next time UI is built. Falls back to English, then to the key.
 * @param {() => string} getLocale
 * @returns {(key: string, params?: Record<string, string | number>) => string}
 */
function createTranslator(getLocale) {
	return (key, params = {}) => {
		const language = String(getLocale()).toLowerCase().startsWith("es") ? "es" : "en";
		const template = MESSAGES[language][key] ?? MESSAGES.en[key] ?? key;
		return template.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match));
	};
}

/** Discord client locale, falling back to the document and system languages. */
function discordLocale() {
	try {
		const locale = globalThis.BdApi?.Webpack?.getStore?.("LocaleStore")?.locale;
		if (locale) return locale;
	} catch { /* store not available: use the fallbacks */ }
	return globalThis.document?.documentElement?.lang || globalThis.navigator?.language || "en-US";
}

const t = createTranslator(discordLocale);

// =============================================================================
// Shared constants and DOM parsing
// =============================================================================

/** Stable settings key for the pack that holds items with an unknown server. */
const MISC_GROUP = "__misc__";

/** Migrates the pre-3.26 pack key, which was the Spanish label "Varios". */
const migratePackName = (name) => (name === "Varios" ? MISC_GROUP : name);

/** Display title of a group; only the unknown-server pack needs translating. */
const groupTitle = (name) => (name === MISC_GROUP ? t("misc") : name);

const STICKER_EXT = Object.freeze({ 1: "png", 2: "png", 4: "gif" }); // format 3 (Lottie) has no static image URL
const FALLBACK_CDN = "https://media.discordapp.net";
const STICKER_SELECTOR = '[data-type="sticker"]';

/**
 * Reads a sticker from its DOM element, or null if it isn't a usable sticker.
 * @param {HTMLElement | null | undefined} target
 * @returns {{id: string, name: string, url: string} | null}
 */
function parseSticker(target) {
	if (!target || target.className?.includes?.("lottieCanvas")) return null;

	const { id, name, type, formatType } = target.dataset ?? {};
	if (type !== "sticker" || !/^\d+$/.test(id ?? "")) return null;

	const format = Number(formatType) || 1;
	const ext = STICKER_EXT[format];
	if (!ext) return null;

	const img = target instanceof HTMLImageElement ? target : target.querySelector?.("img");
	const cdn = globalThis.GLOBAL_ENV?.MEDIA_PROXY_ENDPOINT ?? FALLBACK_CDN;
	const url = img?.src || `${cdn}/stickers/${id}.${ext}?size=160&quality=lossless`;

	return { id, name: name || "sticker", url };
}

const EMOJI_SELECTOR = '[data-type="emoji"]';

/**
 * Nitro emoji packs that Discord shows as locked (e.g. Mochi). The CDN serves their
 * images regardless, so they can be displayed and sent as URLs without Nitro.
 * Other packs are learned automatically when opened in Discord's emoji picker.
 */
const NITRO_PACKS = Object.freeze([
	{
		name: "Mochi",
		emojis: [
			["1557770563110305885", "mochi_joy"],
			["1557770564515401770", "mochi_cute"],
			["1557770566860283966", "mochi_shocked"],
			["1557770567296221216", "mochi_f"],
			["1557770564980965457", "mochi_sweat"],
			["1557770565912232030", "mochi_salute"],
			["1557770565912232031", "mochi_thinking"],
			["1557770567921307668", "mochi_rage"],
			["1557770568420303008", "mochi_wave"],
			["1557770563110305884", "mochi_sob"],
			["1557770563596980406", "mochi_heart"],
			["1557770563596980407", "mochi_eyes"],
			["1557770564058226740", "mochi_thumbs_up"],
			["1557770564058226741", "mochi_skull"],
			["1557770564515401769", "mochi_fire"],
			["1557770564980965456", "mochi_100"],
			["1557770565446668358", "mochi_hug"],
			["1557770565446668359", "mochi_kiss"],
			["1557770566356836432", "mochi_smile_hearts"],
			["1557770566356836433", "mochi_pray"],
			["1557770566860283965", "mochi_aww"],
			["1557770567296221214", "mochi_cooked"],
			["1557770567296221215", "mochi_gg"],
			["1557770567921307669", "mochi_hype"],
			["1557770568420303009", "mochi_knife"],
		],
	},
]);

/** How many items the Recent / Most used sections show. */
const TOP_LIMIT = 24;

// Roots of rendered chat messages, so stickers/emojis in the picker or editor aren't matched.
const CHAT_ROOTS = [
	'[id^="chat-messages-"]',
	'[id^="message-accessories-"]',
	'[id^="message-content-"]',
	'[id^="search-result-"]',
	'[class*="messageListItem"]',
];
const CHAT_EXPR_SELECTOR = CHAT_ROOTS.flatMap((root) => [`${root} ${STICKER_SELECTOR}`, `${root} ${EMOJI_SELECTOR}`]).join(",");

/**
 * Reads an emoji from its DOM element, or null if it isn't a usable emoji.
 * @param {HTMLElement | null | undefined} target
 * @returns {{id: string, name: string, url: string} | null}
 */
function parseEmoji(target) {
	if (!target) return null;

	const { id, type, name } = target.dataset ?? {};
	if (type !== "emoji" || !/^\d+$/.test(id ?? "")) return null;

	const img = target instanceof HTMLImageElement ? target : target.querySelector?.("img");
	if (!img?.src) return null;

	// Falls back to the alt text (":Name:") when data-name is missing.
	const raw = name ?? img.getAttribute?.("alt") ?? "";
	const clean = String(raw).replace(/^:|:$/g, "").trim();

	return { id, name: clean || "emoji", url: img.src };
}

// =============================================================================
// Usage tracking (what you send, where, and how often)
// =============================================================================

// Patterns for expressions in message content: custom emoji tokens and CDN URLs.
const EMOJI_TOKEN = /<(a?):([A-Za-z0-9_]{2,32}):(\d{15,25})>/g;
const EMOJI_URL = /https?:\/\/(?:cdn\.discordapp\.com|media\.discordapp\.net)\/emojis\/(\d{15,25})\.(?:webp|png|gif)[^\s<>)]*/gi;
const STICKER_URL = /https?:\/\/(?:cdn\.discordapp\.com|media\.discordapp\.net)\/stickers\/(\d{15,25})\.(?:png|webp|gif)[^\s<>)]*/gi;

/**
 * Finds the stickers and emojis a message contains: real emoji tokens (<:x:id>),
 * CDN URLs (the fallback send format) and real stickers (sticker_items).
 * Each one is counted once per message.
 * @returns {{kind: "emoji" | "sticker", id: string, name: string, url: string}[]}
 */
function extractUsages(message) {
	const found = new Map();
	const add = (kind, id, name, url) => {
		const key = `${kind}:${id}`;
		if (!found.has(key)) found.set(key, { kind, id, name, url });
	};
	const content = String(message?.content ?? "");

	for (const m of content.matchAll(EMOJI_TOKEN)) {
		const [, animated, name, id] = m;
		add("emoji", id, name, `https://cdn.discordapp.com/emojis/${id}.${animated ? "gif" : "webp"}?size=160&quality=lossless`);
	}
	for (const m of content.matchAll(EMOJI_URL)) add("emoji", m[1], "", m[0]);
	for (const m of content.matchAll(STICKER_URL)) add("sticker", m[1], "", m[0]);

	for (const sticker of message?.sticker_items ?? message?.stickerItems ?? []) {
		const id = String(sticker?.id ?? "");
		const ext = STICKER_EXT[sticker?.format_type ?? sticker?.formatType ?? 1];
		if (/^\d+$/.test(id) && ext) {
			add("sticker", id, String(sticker.name ?? ""), `https://media.discordapp.net/stickers/${id}.${ext}?size=160&quality=lossless`);
		}
	}
	return [...found.values()];
}

/**
 * Persists how often (and where) each emoji, sticker and GIF is sent.
 * Entry shape: { n: total sends, last: timestamp, g: sends per guild,
 * l: last send per guild ("dm" = no guild), name, url }.
 */
class UsageTracker {
	static LIMIT = 400; // max entries per kind; the least used are evicted first
	static PROTECTED = 100; // the newest entries are exempt from eviction
	static ID_RULES = Object.freeze({ emoji: /^\d+$/, sticker: /^\d+$/, gif: /^https:\/\/\S+$/ });

	constructor(storage, pluginName, key = "usage") {
		this.storage = storage;
		this.pluginName = pluginName;
		this.key = key;
		this.data = { emoji: {}, sticker: {}, gif: {} };
		this.timer = null;
	}

	load() {
		try {
			const saved = this.storage.load(this.pluginName, this.key);
			for (const [kind, rule] of Object.entries(UsageTracker.ID_RULES)) {
				this.data[kind] = UsageTracker.sanitize(saved?.[kind], rule);
			}
		} catch { /* start empty */ }
	}

	/** Drops corrupt entries and fills in fields missing from older versions. */
	static sanitize(bucket, idRule) {
		const clean = {};
		if (!bucket || typeof bucket !== "object") return clean;
		for (const [id, raw] of Object.entries(bucket)) {
			if (!idRule.test(id) || !raw || typeof raw !== "object") continue;
			const g = raw.g && typeof raw.g === "object" ? raw.g : {};
			const last = Number(raw.last) || 0;
			let l = raw.l && typeof raw.l === "object" ? raw.l : null;
			if (!l) {
				// v3.5.0 didn't store per-server timestamps; they can only be inferred when there was a single place.
				const places = Object.keys(g);
				l = places.length === 1 ? { [places[0]]: last } : {};
			}
			clean[id] = { n: Number(raw.n) || 0, last, g, l, name: String(raw.name ?? ""), url: String(raw.url ?? "") };
			if (raw.src) Object.assign(clean[id], { src: String(raw.src), format: raw.format, thumb: String(raw.thumb ?? "") });
		}
		return clean;
	}

	/**
	 * @param {"emoji"|"sticker"|"gif"} kind
	 * @param {{id: string, name?: string, url?: string}} item
	 * @param {string|null} guildId null when sent in a DM
	 */
	record(kind, item, guildId, at = Date.now()) {
		const bucket = this.data[kind];
		const id = String(item?.id ?? "");
		if (!bucket || !UsageTracker.ID_RULES[kind].test(id)) return;

		const entry = (bucket[id] ??= { n: 0, last: 0, g: {}, l: {}, name: "", url: "" });
		entry.n += 1;
		entry.last = at;
		const where = guildId ? String(guildId) : "dm";
		entry.g[where] = (entry.g[where] ?? 0) + 1;
		entry.l[where] = at;
		if (item.name && !entry.name) entry.name = String(item.name);
		if (item.url && !entry.url) entry.url = String(item.url);
		// GIFs also keep their media source so they can be redrawn later; refreshed on every send.
		if (item.src) Object.assign(entry, { src: item.src, format: item.format, thumb: item.thumb ?? "" });

		this.prune(kind);
		this.scheduleSave();
	}

	/** Evicts the least used entries once over LIMIT, sparing the newest ones. */
	prune(kind) {
		const bucket = this.data[kind];
		const ids = Object.keys(bucket);
		if (ids.length <= UsageTracker.LIMIT) return;
		ids.sort((a, b) => bucket[b].last - bucket[a].last);
		const evictable = ids
			.slice(UsageTracker.PROTECTED)
			.sort((a, b) => bucket[a].n - bucket[b].n || bucket[a].last - bucket[b].last);
		for (const id of evictable.slice(0, ids.length - UsageTracker.LIMIT)) delete bucket[id];
	}

	/** Most used: global or, with guildId, in that server. Ties go to the most recent. */
	top(kind, { guildId = null, limit = 24 } = {}) {
		const bucket = this.data[kind] ?? {};
		return Object.entries(bucket)
			.map(([id, e]) => ({ id, ...e, score: guildId ? e.g?.[String(guildId)] ?? 0 : e.n }))
			.filter((e) => e.score > 0)
			.sort((a, b) => b.score - a.score || b.last - a.last)
			.slice(0, limit);
	}

	/** Recent: global or, with guildId, the last things you sent in that server. */
	recent(kind, { guildId = null, limit = 24 } = {}) {
		const bucket = this.data[kind] ?? {};
		return Object.entries(bucket)
			.map(([id, e]) => ({ id, ...e, at: guildId ? e.l?.[String(guildId)] ?? 0 : e.last }))
			.filter((e) => e.at > 0)
			.sort((a, b) => b.at - a.at)
			.slice(0, limit);
	}

	/** Debounces writes so a burst of sends results in a single save. */
	scheduleSave() {
		if (this.timer) return;
		this.timer = setTimeout(() => this.flush(), 2000);
	}

	flush() {
		if (this.timer) clearTimeout(this.timer);
		this.timer = null;
		try {
			this.storage.save(this.pluginName, this.key, this.data);
		} catch (error) {
			console.warn("[StickerViewer] Couldn't save the usage history:", error);
		}
	}
}

// =============================================================================
// GIF service (Discord favorites and search)
// =============================================================================

/** Reads favorite GIFs and queries Discord's GIF search, with caching and request de-duplication. */
class GifService {
	static TTL = 5 * 60_000;
	static ERROR_TTL = 30_000; // back-off after a failure so repaints don't retry immediately
	static CACHE_LIMIT = 30;
	static KNOWN_LIMIT = 500;

	/**
	 * @param {{favoritesMap: () => object, request: (path: string, query: object) => Promise<any>, locale?: () => string}} deps
	 */
	constructor({ favoritesMap, request, locale = () => "en-US" }) {
		this.favoritesMap = favoritesMap;
		this.request = request;
		this.locale = locale;
		this.cache = new Map(); // query -> {items, failed, expires}
		this.pending = new Map(); // query -> Promise (avoids duplicate requests)
		this.known = new Map(); // url -> item, to recognize what you send
	}

	/** Normalizes a favorite or search result; null if it can't be shown or sent. */
	static toItem(url, raw) {
		const absolute = (value) => (String(value ?? "").startsWith("//") ? `https:${value}` : String(value ?? ""));
		const link = absolute(url);
		const src = absolute(raw?.src ?? raw?.gif_src);
		if (!/^https:\/\//.test(link) || !/^https:\/\//.test(src)) return null;

		// format: 1 = image, 2 = video. Search results omit it, so it's inferred from the extension.
		const video = raw.format === 2 || (raw.format !== 1 && /\.(mp4|webm)(\?|$)/i.test(src));
		const slug = link.split(/[?#]/)[0].replace(/\/+$/, "").split("/").pop() ?? "";
		return {
			kind: "gif",
			id: link,
			url: link,
			src,
			format: video ? 2 : 1,
			thumb: video ? absolute(raw.preview) : src,
			name: slug.replace(/\.(gif|mp4|webm)$/i, "").replace(/-gif-\d+$|-\d{6,}$/i, "").replace(/[-_]+/g, " "),
		};
	}

	/** Favorites, newest first. Discord loads them into its store when its own picker opens. */
	favorites() {
		try {
			return Object.entries(this.favoritesMap() ?? {})
				.sort(([, a], [, b]) => (b?.order ?? 0) - (a?.order ?? 0))
				.map(([url, raw]) => GifService.toItem(url, raw))
				.filter(Boolean);
		} catch (error) {
			console.warn("[StickerViewer] Couldn't read favorite GIFs:", error);
			return [];
		}
	}

	/** Cached response for the query ("" = trending), or null if it must be requested. */
	peek(query) {
		const hit = this.cache.get(query);
		return hit && hit.expires > Date.now() ? hit : null;
	}

	/** Requests results from Discord. Never rejects: a failure becomes {failed: true}. */
	fetch(query) {
		const cached = this.peek(query);
		if (cached) return Promise.resolve(cached);
		if (this.pending.has(query)) return this.pending.get(query);

		const path = query ? "/gifs/search" : "/gifs/trending-gifs";
		const params = { media_format: "mp4", locale: this.locale(), limit: 50, ...(query ? { q: query } : {}) };
		const task = Promise.resolve()
			.then(() => this.request(path, params))
			.then((body) => {
				if (!Array.isArray(body)) throw new Error("Unexpected response");
				const items = body.map((raw) => GifService.toItem(raw?.url, raw)).filter(Boolean);
				return { items, failed: false, expires: Date.now() + GifService.TTL };
			})
			.catch((error) => {
				console.warn("[StickerViewer] GIF search failed:", error);
				return { items: [], failed: true, expires: Date.now() + GifService.ERROR_TTL };
			})
			.then((entry) => {
				this.cache.delete(query);
				this.cache.set(query, entry);
				if (this.cache.size > GifService.CACHE_LIMIT) this.cache.delete(this.cache.keys().next().value);
				this.pending.delete(query);
				return entry;
			});
		this.pending.set(query, task);
		return task;
	}

	remember(item) {
		this.known.set(item.url, item);
		if (this.known.size > GifService.KNOWN_LIMIT) this.known.delete(this.known.keys().next().value);
	}

	/** The GIF whose link is exactly this text (sent from the panel or a favorite), or null. */
	lookup(content) {
		const url = String(content ?? "").trim();
		if (!/^https:\/\/\S+$/.test(url)) return null;
		if (this.known.has(url)) return this.known.get(url);
		try {
			const raw = this.favoritesMap()?.[url];
			return raw ? GifService.toItem(url, raw) : null;
		} catch {
			return null;
		}
	}
}

// =============================================================================
// Icons
// =============================================================================

/** SVG path data (24x24 viewBox, stroked) for the panel's special sections. */
const GLYPHS = Object.freeze({
	search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
	trend: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
	smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/>',
	sticker: '<path d="M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/><path d="M15 3v6h6"/><path d="M8 13s1.5 2 4 2 4-2 4-2"/><path d="M9 10h.01"/><path d="M15 14h.01"/>',
	folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
	clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
	heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
	history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
	globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
	pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
	linkOff: '<path d="m18.84 12.25 1.72-1.71a5 5 0 0 0-.12-7.07 5 5 0 0 0-6.95 0l-1.72 1.71"/><path d="m5.17 11.75-1.71 1.71a5 5 0 0 0 .12 7.07 5 5 0 0 0 6.95 0l1.71-1.71"/><path d="M8 2v3"/><path d="M2 8h3"/><path d="M16 19v3"/><path d="M19 16h3"/>',
	mute: '<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/>',
	send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
});

/** SVG markup for an icon from GLYPHS. */
function glyphMarkup(name, size) {
	return (
		`<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" ` +
		`stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GLYPHS[name] ?? ""}</svg>`
	);
}

/** Builds an inline SVG icon element from GLYPHS. */
function glyphIcon(name, size = 16) {
	const holder = document.createElement("span");
	holder.style.cssText = "display:flex;";
	holder.innerHTML = glyphMarkup(name, size);
	return holder;
}

// =============================================================================
// Saved items store
// =============================================================================
class StickerStore {
	/** @param {{load: Function, save: Function}} storage */
	constructor(storage, pluginName, key = "stickers") {
		this.storage = storage;
		this.pluginName = pluginName;
		this.key = key;
		/** @type {Map<string, {id: string, name: string, url: string}>} */
		this.items = new Map();
	}

	load() {
		this.items = new Map();
		try {
			const data = this.storage.load(this.pluginName, this.key);
			if (!Array.isArray(data)) return;
			for (const raw of data) {
				const item = StickerStore.normalize(raw);
				if (item) this.items.set(item.id, item);
			}
		} catch (error) {
			console.error("[StickerViewer] Couldn't load:", error);
		}
	}

	/** Accepts the legacy format (a bare URL string) and the current {id, name, url} object. */
	static normalize(raw) {
		if (typeof raw === "string") {
			return StickerStore.isValidUrl(raw) ? { id: raw, name: "", url: raw } : null;
		}
		if (raw && typeof raw.id === "string" && StickerStore.isValidUrl(raw.url)) {
			return { id: raw.id, name: String(raw.name ?? ""), url: raw.url };
		}
		return null;
	}

	persist() {
		try {
			this.storage.save(this.pluginName, this.key, [...this.items.values()]);
		} catch (error) {
			console.error("[StickerViewer] Couldn't save:", error);
		}
	}

	has(id) {
		return this.items.has(id);
	}

	/** @returns {boolean} false if the item is invalid or already saved */
	add(item) {
		const normalized = StickerStore.normalize(item);
		if (!normalized || this.items.has(normalized.id)) return false;
		this.items.set(normalized.id, normalized);
		this.persist();
		return true;
	}

	remove(id) {
		const removed = this.items.delete(id);
		if (removed) this.persist();
		return removed;
	}

	list() {
		return [...this.items.values()];
	}

	static isValidUrl(value) {
		try {
			const { protocol } = new URL(value);
			return protocol === "https:" || protocol === "http:";
		} catch {
			return false;
		}
	}
}

// =============================================================================
// Favorite star overlay
// =============================================================================

/**
 * A single floating button in <body>, placed over whichever sticker/emoji is hovered.
 * It lives outside the DOM React manages (React would wipe it on re-render) and the
 * same element is reused, so each mouse event is cheap.
 */
class FavoriteStar {
	static SIZE = 26;
	static SVG_NS = "http://www.w3.org/2000/svg";
	static STAR_PATH = "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z";

	/** @param {{isSaved: (id: string) => boolean, onToggle: (sticker: object) => void}} deps */
	constructor({ isSaved, onToggle }) {
		this.isSaved = isSaved;
		this.onToggle = onToggle;
		this.button = null;
		this.path = null;
		this.target = null;
		this.sticker = null;
		this.onOver = this.onOver.bind(this);
		this.hide = this.hide.bind(this);
	}

	mount() {
		if (this.button) return;
		this.button = this.build();
		document.body.append(this.button);
		document.addEventListener("mouseover", this.onOver, true);
		document.addEventListener("scroll", this.hide, true);
		window.addEventListener("blur", this.hide);
	}

	unmount() {
		document.removeEventListener("mouseover", this.onOver, true);
		document.removeEventListener("scroll", this.hide, true);
		window.removeEventListener("blur", this.hide);
		this.button?.remove();
		this.button = this.path = this.target = this.sticker = null;
	}

	build() {
		const { SIZE, SVG_NS, STAR_PATH } = FavoriteStar;
		const button = document.createElement("button");
		button.type = "button";
		button.id = "sticker-viewer-star";
		button.style.cssText = `
			position:fixed;display:none;z-index:99999;width:${SIZE}px;height:${SIZE}px;padding:0;
			border:none;border-radius:50%;cursor:pointer;background:rgba(0,0,0,.65);
			align-items:center;justify-content:center;box-shadow:0 1px 4px rgba(0,0,0,.5);
		`;

		const svg = document.createElementNS(SVG_NS, "svg");
		svg.setAttribute("viewBox", "0 0 24 24");
		svg.setAttribute("width", "16");
		svg.setAttribute("height", "16");
		const path = document.createElementNS(SVG_NS, "path");
		path.setAttribute("d", STAR_PATH);
		path.setAttribute("stroke-width", "2");
		path.setAttribute("stroke-linejoin", "round");
		svg.append(path);
		button.append(svg);
		this.path = path;

		// Discord's picker closes on outside clicks, so keep these events from bubbling.
		for (const type of ["mousedown", "mouseup", "pointerdown", "pointerup"]) {
			button.addEventListener(type, (e) => e.stopPropagation());
		}
		button.addEventListener("click", (e) => {
			e.preventDefault();
			e.stopPropagation();
			if (!this.sticker) return;
			this.onToggle(this.sticker);
			this.refresh();
		});
		return button;
	}

	onOver(event) {
		const node = event.target;
		if (!(node instanceof Element) || !this.button) return;
		if (node === this.button || this.button.contains(node)) return; // the cursor is moving onto the star itself

		const el = node.closest(STICKER_SELECTOR + "," + EMOJI_SELECTOR);
		if (!el) return this.hide();
		if (el === this.target) return;

		const sticker = el.matches?.(EMOJI_SELECTOR) ? parseEmoji(el) : parseSticker(el);
		if (!sticker) return this.hide();

		this.target = el;
		this.sticker = sticker;
		this.place();
		this.refresh();
		this.button.style.display = "flex";
	}

	place() {
		const rect = this.target.getBoundingClientRect();
		const { SIZE } = FavoriteStar;
		this.button.style.left = `${Math.max(0, rect.right - SIZE - 4)}px`;
		this.button.style.top = `${Math.max(0, rect.top + 4)}px`;
	}

	/** Filled (golden) star when saved, outlined when not. */
	refresh() {
		if (!this.path || !this.sticker) return;
		const saved = this.isSaved(this.sticker.id);
		this.path.setAttribute("fill", saved ? "var(--text-feedback-warning)" : "none");
		this.path.setAttribute("stroke", saved ? "var(--text-feedback-warning)" : "#ffffff");
		this.button.title = saved ? t("removeFromMyStickers") : t("saveToMyStickers");
	}

	hide() {
		if (this.button) this.button.style.display = "none";
		this.target = null;
		this.sticker = null;
	}
}

// =============================================================================
// Chat editor insertion
// =============================================================================

/**
 * Inserts text into Discord's Slate editor. Writing to the DOM directly
 * (e.g. execCommand) desyncs Slate's internal model, so insertion goes through
 * Discord's dispatcher, with a synthetic paste event as a fallback.
 */
class ChatInserter {
	constructor() {
		this.dispatcher = undefined; // undefined = not looked up yet, null = not found
	}

	getTextbox() {
		return document.querySelector('div[role="textbox"][contenteditable="true"]');
	}

	findDispatcher() {
		if (this.dispatcher !== undefined) return this.dispatcher;
		try {
			this.dispatcher =
				BdApi.Webpack.getModule((m) => m && typeof m.dispatchToLastSubscribed === "function", {
					searchExports: true,
				}) ?? null;
		} catch (error) {
			console.warn("[StickerViewer] ComponentDispatch not found:", error);
			this.dispatcher = null;
		}
		return this.dispatcher;
	}

	/** @returns {boolean} true if any insertion route ran */
	insert(text) {
		const dispatcher = this.findDispatcher();
		if (dispatcher) {
			try {
				dispatcher.dispatchToLastSubscribed("INSERT_TEXT", { rawText: text, plainText: text });
				return true;
			} catch (error) {
				console.warn("[StickerViewer] INSERT_TEXT failed:", error);
			}
		}

		const textbox = this.getTextbox();
		if (!textbox) return false;
		try {
			textbox.focus();
			const data = new DataTransfer();
			data.setData("text/plain", text);
			textbox.dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }));
			return true;
		} catch (error) {
			console.warn("[StickerViewer] Simulated paste failed:", error);
			return false;
		}
	}

	/** Simulates Enter in the editor; only used when sending without the internal API. */
	pressEnter() {
		const textbox = this.getTextbox();
		if (!textbox) return false;
		const init = { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true };
		textbox.focus();
		textbox.dispatchEvent(new KeyboardEvent("keydown", init));
		return true;
	}
}

// =============================================================================
// Defensive access to Discord modules
// =============================================================================

// Discord renames modules on every build, so several lookups are tried in a chain
// instead of relying on a single filter. Lookups return null instead of throwing.
const Wp = {
	/** Module that has ALL these keys as exports. */
	byKeys(...keys) {
		try {
			const m = BdApi.Webpack.getByKeys(...keys);
			if (m && (typeof m === "object" || typeof m === "function")) return m;
		} catch { /* ignore */ }
		return null;
	},

	/** Module for which the filter returns true. */
	search(filter) {
		try {
			const m = BdApi.Webpack.getModule(filter, { searchExports: true });
			if (m && (typeof m === "object" || typeof m === "function")) return m;
		} catch { /* ignore */ }
		return null;
	},

	/**
	 * [name, function] pairs of an object, including inherited ones.
	 * Discord stores are class instances whose methods live on the prototype,
	 * so the prototype chain has to be walked to see them.
	 */
	entries(module) {
		const out = [];
		const seen = new Set();
		let current = module;
		while (current && (typeof current === "object" || typeof current === "function")) {
			let names;
			try {
				names = Object.getOwnPropertyNames(current);
			} catch {
				break;
			}
			for (const name of names) {
				if (seen.has(name)) continue;
				seen.add(name);
				let value;
				try {
					value = current[name];
				} catch {
					continue;
				}
				if (typeof value === "function") out.push([name, value]);
			}
			current = Object.getPrototypeOf(current);
			if (current === Object.prototype) break;
		}
		return out;
	},

};

// =============================================================================
// Message sending
// =============================================================================

/** Sends stickers and emojis to the current channel, preferring the real thing over a URL. */
class StickerSender {
	/** @param {ChatInserter} inserter */
	constructor(inserter) {
		this.inserter = inserter;
		this.messageStore = undefined;
	}

	findMessageStore() {
		if (this.messageStore !== undefined) return this.messageStore;
		let module = Wp.byKeys("sendMessage", "receiveMessage") ?? Wp.byKeys("sendMessage");
		if (!module || typeof module.sendMessage !== "function") {
			module = Wp.search(
				(m) => m && typeof m.sendMessage === "function" && typeof m.receiveMessage === "function"
			);
		}
		this.messageStore = module && typeof module.sendMessage === "function" ? module : null;
		return this.messageStore;
	}

	getChannelId() {
		try {
			const stores = BdApi.Webpack.Stores;
			if (stores?.SelectedChannelStore?.getChannelId) {
				return stores.SelectedChannelStore.getChannelId();
			}
			const module = Wp.byKeys("getChannelId") ?? Wp.byKeys("getLastSelectedChannelId");
			if (module?.getChannelId) return module.getChannelId();
		} catch { /* ignore */ }
		return null;
	}

	/**
	 * Sends an item in the best format available: emojis as real emojis (<:name:id>)
	 * when usable here, stickers as real stickers, and otherwise (or on failure) as a
	 * CDN URL that Discord renders as an embed.
	 * @param {{id: string, name: string, url: string}} item
	 * @returns {Promise<"sent" | "failed" | "cancelled">} "cancelled" = the user declined the embed warning
	 */
	async send(item) {
		const code = this.emojiCode(item);
		if (code && this.canUseEmoji(item)) {
			if (await this.sendText(code)) return "sent";
			console.info("[StickerViewer] Real emoji not sent, using the URL.");
		}
		if (this.isStickerItem(item) && (await this.sendAsSticker(item))) return "sent";
		const proceed = (await this.plugin?.confirmEmbedlessSend?.()) ?? true;
		if (!proceed) return "cancelled";
		if (await this.sendAsUrl(this.urlFor(item))) return "sent";
		return "failed";
	}

	/** Item URL with the size chosen in settings (stickers and emojis separately). */
	sized(item) {
		const key = StickerSender.isEmojiItem(item) ? "emojiSize" : "stickerSize";
		return StickerSender.withSize(item.url, this.plugin?.settings?.[key]);
	}

	/** Fallback URL: chosen size and, for animated emojis, with animation. */
	urlFor(item) {
		const url = this.sized(item);
		if (!StickerSender.isEmojiItem(item) || !this.isAnimatedEmoji(item)) return url;
		return StickerSender.withAnimation(url);
	}

	/** An emoji .webp without ?animated=true looks static. .gif files already move. */
	static withAnimation(url) {
		try {
			const u = new URL(url);
			if (!u.pathname.endsWith(".webp")) return url;
			u.searchParams.set("animated", "true");
			return u.toString();
		} catch {
			return url;
		}
	}

	/** Changes ?size= only on Discord sticker/emoji URLs; everything else is untouched. */
	static withSize(url, px) {
		if (!px || !/^https?:\/\/(cdn\.discordapp\.com|media\.discordapp\.net)\/(stickers|emojis)\//.test(url ?? "")) return url;
		try {
			const u = new URL(url);
			u.searchParams.set("size", String(px));
			return u.toString();
		} catch {
			return url;
		}
	}

	/** Whether the item is a Discord server sticker (numeric id and a /stickers/ URL). */
	isStickerItem(item) {
		return /^\d+$/.test(item?.id ?? "") && /\/stickers\/\d+/.test(item?.url ?? "");
	}

	/**
	 * Sends as a real Discord sticker if the account can use it here.
	 * @returns {Promise<boolean>} false = use the fallback URL
	 */
	async sendAsSticker(item) {
		const log = (ok, reason) => {
			console.info(`[StickerViewer] Sticker ${item.name ?? ""} (${item.id}) -> ${ok ? "REAL" : "URL"}: ${reason}`);
			return ok;
		};
		try {
			const actions = this.findMessageStore();
			const channelId = this.getChannelId();
			if (!actions || !channelId) return log(false, "no channel or message module");

			const sticker = StickerSender.store("StickersStore")?.getStickerById?.(item.id) ?? null;
			if (sticker?.available === false) return log(false, "sticker unavailable");

			const currentGuild = StickerSender.store("SelectedGuildStore")?.getGuildId?.() ?? null;
			const stickerGuild = sticker?.guild_id ?? sticker?.guildId ?? null;
			const inCurrent = !!currentGuild && !!stickerGuild && String(stickerGuild) === String(currentGuild);

			if (!inCurrent) {
				// Another server: requires Nitro and the external stickers permission in the channel.
				const user = StickerSender.store("UserStore")?.getCurrentUser?.();
				if (!(user?.premiumType === 1 || user?.premiumType === 2)) {
					return log(false, `other server/DM without Nitro (premiumType=${user?.premiumType ?? "?"})`);
				}
				try {
					const channel = StickerSender.store("ChannelStore")?.getChannel?.(channelId);
					const can = StickerSender.store("PermissionStore")?.can?.(1n << 37n, channel); // USE_EXTERNAL_STICKERS
					if (can === false) return log(false, "the channel doesn't allow external stickers");
				} catch { /* couldn't check: try anyway */ }
			}

			let result;
			if (typeof actions.sendStickers === "function") {
				result = await actions.sendStickers(channelId, [item.id], "", {});
			} else {
				result = await actions.sendMessage(
					channelId,
					{ content: "", tts: false, invalidEmojis: [], validNonShortcutEmojis: [] },
					undefined,
					{ stickerIds: [item.id] }
				);
			}
			if (result?.ok === false) throw new Error(`Send rejected (${result.status ?? "?"})`);
			return log(true, inCurrent ? "belongs to the current server" : "other server with Nitro");
		} catch (error) {
			return log(false, `error: ${error?.message ?? error}`);
		}
	}

	/** Text to insert in the chat box: real emoji if usable; otherwise the URL. */
	payload(item) {
		const code = this.emojiCode(item);
		return code && this.canUseEmoji(item) ? code : StickerSender.fastCdn(this.urlFor(item));
	}

	/** "<:name:id>" / "<a:name:id>" for emojis; null if it isn't an emoji. */
	emojiCode(item) {
		if (!StickerSender.isEmojiItem(item) || !/^\d+$/.test(item?.id ?? "")) return null;
		const animated = this.isAnimatedEmoji(item);
		let name = String(item.name ?? "").replace(/[^A-Za-z0-9_]/g, "_");
		if (name.length < 2) name = "emoji";
		return `<${animated ? "a" : ""}:${name}:${item.id}>`;
	}

	/** Emoji known to Discord (to learn its server and whether it's available). */
	lookupEmoji(id) {
		try {
			const store = StickerSender.store("EmojiStore");
			return store?.getCustomEmojiById?.(id) ?? null;
		} catch {
			return null;
		}
	}

	/** The stored URL may be a static picker thumbnail, so Discord's own record is checked too. */
	isAnimatedEmoji(item, emoji = this.findEmoji(item.id)) {
		return (
			/\.gif(\?|$)/i.test(item.url ?? "") ||
			/[?&]animated=true/i.test(item.url ?? "") ||
			emoji?.animated === true
		);
	}

	/** Emoji by id: global index or, if missing, the current server's list. */
	findEmoji(id) {
		return this.lookupEmoji(id) ?? this.currentGuildEmoji(id);
	}

	/** Emoji with that id in the current channel's server, or null. */
	currentGuildEmoji(id) {
		try {
			const guildId = StickerSender.store("SelectedGuildStore")?.getGuildId?.();
			if (!guildId) return null;
			const raw = StickerSender.store("EmojiStore")?.getGuildEmoji?.(guildId);
			const list = Array.isArray(raw) ? raw : raw ? [...(raw.values?.() ?? Object.values(raw))] : [];
			return list.find((e) => String(e?.id) === String(id)) ?? null;
		} catch {
			return null;
		}
	}

	/**
	 * Will it render as a real emoji when sent here? Discord doesn't raise an error
	 * otherwise; it just shows the raw "<:x:123>" text, so this is checked beforehand.
	 * - Locked (the server lost boosts): no.
	 * - Animated without Nitro: no, not even in its own server.
	 * - Static from the current channel's server: yes.
	 * - From another server: only with Nitro (or if Discord says it can be used).
	 * Logs the decision and its reason.
	 */
	canUseEmoji(item) {
		const why = (ok, reason) => {
			console.info(`[StickerViewer] Emoji ${item?.name ?? ""} (${item?.id}) -> ${ok ? "REAL" : "URL"}: ${reason}`);
			return ok;
		};
		try {
			const known = this.lookupEmoji(item.id);
			const local = this.currentGuildEmoji(item.id);
			const emoji = known ?? local;
			if (known?.available === false || local?.available === false) {
				return why(false, "emoji locked or unavailable");
			}

			const user = StickerSender.store("UserStore")?.getCurrentUser?.();
			// premiumType: 1 = Nitro Classic, 2 = Nitro, 3 = Nitro Basic
			const nitro = [1, 2, 3].includes(user?.premiumType);
			// "managed" = integration emojis (Twitch), which don't require Nitro.
			if (!nitro && !emoji?.managed && this.isAnimatedEmoji(item, emoji)) {
				return why(false, "animated without Nitro");
			}

			const currentGuild = StickerSender.store("SelectedGuildStore")?.getGuildId?.() ?? null;
			if (local || (currentGuild && String(emoji?.guildId) === String(currentGuild))) {
				return why(true, "belongs to the current server");
			}

			const viaStore = StickerSender.store("EmojiStore")?.canUseEmojisEverywhere?.(user);
			if (typeof viaStore === "boolean") return why(viaStore, `other server, canUseEmojisEverywhere=${viaStore}`);
			return why(nitro, `other server/DM (premiumType=${user?.premiumType ?? "?"})`);
		} catch (error) {
			return why(false, `error: ${error?.message ?? error}`);
		}
	}

	/** Sends text: editor + Enter and, if that fails, the internal API. */
	async sendText(text) {
		if (this.inserter.insert(text)) {
			await new Promise((resolve) => setTimeout(resolve, 90));
			if (this.inserter.pressEnter()) return true;
		}

		const actions = this.findMessageStore();
		const channelId = this.getChannelId();
		if (!actions || !channelId) return false;

		try {
			const result = await actions.sendMessage(channelId, {
				content: text,
				tts: false,
				nonce: StickerSender.nonce(),
				invalidEmojis: [],
				validNonShortcutEmojis: [],
			});
			if (result?.ok === false) throw new Error(`Send rejected (${result.status ?? "?"})`);
			return true;
		} catch (error) {
			console.warn("[StickerViewer] Direct send failed:", error);
			return false;
		}
	}

	/** Sends the URL so Discord renders it as an embed. */
	async sendAsUrl(url) {
		return this.sendText(StickerSender.fastCdn(url));
	}

	/** Whether the item is a server emoji rather than a sticker (same rule as StickerViewer.isEmoji). */
	static isEmojiItem(item) {
		return /(cdn\.discordapp\.com|media\.discordapp\.net)\/emojis\//.test(item?.url ?? "");
	}

	/** Discord store by name (duplicates StickerViewer.store, which isn't visible from here). */
	static store(name) {
		try {
			const viaStores = (BdApi.Webpack.Stores ?? {})[name];
			if (viaStores) return viaStores;
		} catch { /* next route */ }
		try {
			return BdApi.Webpack.getStore?.(name) ?? null;
		} catch {
			return null;
		}
	}

	/** Nonce in the same format Discord uses (timestamp in ms). */
	static nonce() {
		return Date.now();
	}

	/**
	 * media.discordapp.net requires signed parameters on some routes; the public CDN
	 * embeds just as well and is more reliable. Only for stickers and emojis, not
	 * attachments (where changing the host would break the link).
	 */
	static fastCdn(url) {
		if (/^https?:\/\/media\.discordapp\.net\/(stickers|emojis)\//.test(url)) {
			return url.replace(/^https?:\/\/media\.discordapp\.net\//, "https://cdn.discordapp.com/");
		}
		return url;
	}
}

// BdApi.Data keys for the saved stickers and saved emojis collections.
const STICKERS_KEY = "stickers";
const EMOJIS_KEY = "emojis";

// =============================================================================
// Performance and layout helpers (no Discord dependencies, testable)
// =============================================================================

/**
 * Runs `task` at most once every `wait` ms. Calls made in between collapse into a
 * single trailing run, so the latest change is never lost.
 * @param {() => void} task
 * @param {number} wait
 * @param {{now?: () => number, setTimer?: typeof setTimeout, clearTimer?: typeof clearTimeout}} [deps]
 */
function createThrottle(task, wait, { now = Date.now, setTimer = setTimeout, clearTimer = clearTimeout } = {}) {
	let timer = null;
	let lastRun = -Infinity;
	const run = () => {
		if (timer !== null) return;
		timer = setTimer(() => {
			timer = null;
			lastRun = now();
			try {
				task();
			} catch (error) {
				console.warn("[StickerViewer] Background task failed:", error);
			}
		}, Math.max(0, wait - (now() - lastRun)));
	};
	run.cancel = () => {
		if (timer !== null) clearTimer(timer);
		timer = null;
	};
	return run;
}

/**
 * Column count and spacing for a square-cell grid.
 * @param {number} width available width in px
 * @param {number} columns fixed column count, or 0 for automatic
 * @param {number} minCell smallest automatic cell in px
 */
function gridLayout(width, columns, minCell) {
	const fit = (gap) => (columns > 0 ? columns : Math.max(1, Math.floor((width + gap) / (minCell + gap))));
	const cell = width / fit(6);
	const gap = Math.max(6, Math.min(16, Math.round(cell * 0.14)));
	const pad = Math.max(4, Math.min(12, Math.round(cell * 0.09)));
	const cols = fit(gap);
	return { cols, gap, pad, size: Math.max(0, (width - gap * (cols - 1)) / cols) };
}

/**
 * Windowed rendering: splits a list into chunks and keeps only the ones near the viewport
 * in the DOM. In "all" mode (or without IntersectionObserver) everything is built at once.
 */
class ChunkRenderer {
	/**
	 * @param {{root: HTMLElement, mode?: "lazy" | "all", margin?: number, keepMounted?: boolean,
	 *          Observer?: typeof IntersectionObserver}} deps
	 */
	constructor({ root, mode = "lazy", margin = 600, keepMounted = false, Observer = globalThis.IntersectionObserver }) {
		this.root = root;
		this.margin = margin;
		this.keepMounted = keepMounted;
		/** @type {Map<HTMLElement, () => Node[]>} */
		this.chunks = new Map();
		this.observer =
			mode === "lazy" && typeof Observer === "function"
				? new Observer((entries) => this.handle(entries), { root, rootMargin: `${margin}px 0px` })
				: null;
	}

	/**
	 * @param {HTMLElement} container
	 * @param {{items: any[], perChunk: number, render: (item: any) => Node,
	 *          heightOf: (count: number) => number, style: string}} options
	 */
	add(container, { items, perChunk, render, heightOf, style }) {
		for (let start = 0; start < items.length; start += perChunk) {
			const slice = items.slice(start, start + perChunk);
			const chunk = container.ownerDocument.createElement("div");
			chunk.style.cssText = style;
			this.chunks.set(chunk, () => slice.map(render));
			container.append(chunk);
			if (this.observer) {
				chunk.style.height = `${heightOf(slice.length)}px`;
				this.observer.observe(chunk);
			} else {
				this.mount(chunk);
			}
		}
	}

	handle(entries) {
		for (const { target, isIntersecting } of entries) {
			if (isIntersecting) this.mount(target);
			else this.unmount(target);
		}
	}

	mount(chunk) {
		const build = this.chunks.get(chunk);
		if (!build || chunk.firstChild) return;
		chunk.append(...build());
		chunk.style.height = "";
	}

	/** Frees the cells but keeps the height, so the scroll position doesn't move. */
	unmount(chunk) {
		if (this.keepMounted || !chunk.firstChild || !chunk.offsetHeight) return;
		chunk.style.height = `${chunk.offsetHeight}px`;
		chunk.replaceChildren();
	}

	/** Builds the chunks already in view synchronously, to avoid a blank frame after repainting. */
	prime() {
		if (!this.observer) return;
		const top = this.root.scrollTop - this.margin;
		const bottom = this.root.scrollTop + this.root.clientHeight + this.margin;
		for (const chunk of this.chunks.keys()) {
			if (chunk.offsetTop > bottom) break;
			if (chunk.offsetTop + chunk.offsetHeight >= top) this.mount(chunk);
		}
	}

	disconnect() {
		this.observer?.disconnect();
		this.chunks.clear();
	}
}

// =============================================================================
// Settings form (pure DOM, injected dependencies)
// =============================================================================

const FIELD_STYLE =
	"width:136px;box-sizing:border-box;height:30px;padding:0 6px;font-size:13px;font-family:inherit;" +
	"border-radius:var(--radius-xs);border:1px solid var(--input-border-default);" +
	"background:var(--input-background-default);color:var(--input-text-default);";

/**
 * Turns a tabs → groups → controls schema into DOM.
 * Each control is `{ type, label, get, set }`; `enabled` (optional) dims it when it doesn't apply.
 */
class SettingsForm {
	/** @param {{doc?: Document, onError?: (error: unknown) => void}} [deps] */
	constructor({ doc = globalThis.document, onError = (e) => console.error("[StickerViewer] Setting not applied:", e) } = {}) {
		this.doc = doc;
		this.onError = onError;
		/** @type {Array<() => void>} */
		this.syncers = [];
	}

	el(tag, props = {}) {
		return Object.assign(this.doc.createElement(tag), props);
	}

	/** Runs an action without breaking the panel and refreshes dependent controls. */
	run(action) {
		try {
			action();
		} catch (error) {
			this.onError(error);
		}
		this.sync();
	}

	sync() {
		for (const syncer of this.syncers) syncer();
	}

	/**
	 * Renders a tab bar plus one page per tab; selecting a tab calls `onTab`.
	 * @param {Array<{id: string, label: string, groups: object[]}>} tabs
	 * @param {{activeId?: string, onTab?: (id: string) => void}} [options]
	 */
	build(tabs, { activeId, onTab = () => {} } = {}) {
		const root = this.el("div");
		const bar = this.el("div", {
			style: "display:flex;gap:2px;padding:3px;margin-bottom:4px;border-radius:var(--radius-sm);background:var(--input-background-default);",
		});
		bar.setAttribute("role", "tablist");

		const views = tabs.map(({ id, label, groups }) => {
			const button = this.el("button", { type: "button", textContent: label });
			button.setAttribute("role", "tab");
			const page = this.el("div");
			page.append(...groups.map((group) => this.group(group)));
			button.addEventListener("click", () => {
				select(id);
				onTab(id);
			});
			bar.append(button);
			return { id, button, page };
		});

		const select = (id) => {
			for (const view of views) {
				const active = view.id === id;
				view.page.style.display = active ? "block" : "none";
				view.button.setAttribute("aria-selected", String(active));
				view.button.style.cssText =
					"flex:1;padding:6px 0;border:0;border-radius:var(--radius-xs);cursor:pointer;font:600 13px/1.2 inherit;" +
					(active
						? "background:var(--interactive-background-selected);color:var(--interactive-text-active);"
						: "background:none;color:var(--interactive-text-default);");
			}
		};

		root.append(bar, ...views.map((view) => view.page));
		select(views.some((view) => view.id === activeId) ? activeId : views[0]?.id);
		this.sync();
		return root;
	}

	group({ title, hint, controls }) {
		const section = this.el("div", { style: "margin-top:14px;" });
		section.append(
			this.el("div", {
				textContent: title,
				style: "margin-bottom:6px;font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--text-muted);",
			}),
			...controls.map((control) => this.row(control))
		);
		if (hint) section.append(this.el("div", { textContent: hint, style: "font-size:12px;line-height:1.4;color:var(--text-muted);" }));
		return section;
	}

	row({ type, enabled, ...control }) {
		if (type === "button") return this.confirmButton(control);

		const row = this.el("label", {
			style: "display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:34px;font-size:13px;color:var(--text-default);",
		});
		const factories = { select: this.select, toggle: this.toggle, color: this.color };
		const input = factories[type].call(this, control);
		row.append(this.el("span", { textContent: control.label }), input);

		if (enabled) {
			this.syncers.push(() => {
				const on = !!enabled();
				input.disabled = !on;
				row.style.opacity = on ? "1" : "0.45";
			});
		}
		return row;
	}

	select({ options, get, set }) {
		const input = this.el("select", { style: FIELD_STYLE });
		const current = String(get());
		for (const [value, text] of options) {
			const option = this.el("option", { value: String(value), textContent: text, selected: String(value) === current });
			// The native dropdown ignores the select's colors: without a solid background it renders white.
			option.style.cssText = "background:var(--background-surface-higher);color:var(--text-default);";
			input.append(option);
		}
		input.addEventListener("change", () => this.run(() => set(input.value)));
		return input;
	}

	toggle({ get, set }) {
		const input = this.el("input", { type: "checkbox", checked: !!get() });
		input.style.cssText = "flex:none;width:18px;height:18px;margin:0;cursor:pointer;accent-color:var(--control-primary-background-default, #5865f2);";
		input.addEventListener("change", () => this.run(() => set(input.checked)));
		return input;
	}

	/** `preview` is called while dragging; `set` only when the color is confirmed. */
	color({ get, preview, set }) {
		const input = this.el("input", { type: "color", value: get() });
		input.style.cssText = "width:48px;height:28px;padding:0;cursor:pointer;background:none;border:1px solid var(--input-border-default);border-radius:var(--radius-xs);";
		input.addEventListener("input", () => this.run(() => preview(input.value)));
		input.addEventListener("change", () => this.run(() => set(input.value)));
		return input;
	}

	/** Destructive action button: the first click asks for confirmation. */
	confirmButton({ label, confirmLabel, run }) {
		const button = this.el("button", {
			type: "button",
			textContent: label,
			style:
				"width:100%;padding:7px 10px;cursor:pointer;font-size:13px;font-family:inherit;border-radius:var(--radius-xs);" +
				"border:1px solid var(--input-border-default);background:none;color:var(--text-default);",
		});
		let armed = false;
		const reset = () => {
			armed = false;
			button.textContent = label;
		};
		button.addEventListener("click", () => {
			if (!armed) {
				armed = true;
				button.textContent = confirmLabel;
				return;
			}
			reset();
			this.run(run);
		});
		button.addEventListener("blur", reset);
		return button;
	}
}

// =============================================================================
// Plugin
// =============================================================================

/**
 * BetterDiscord plugin entry point. Rough layout of the class, in file order:
 * lifecycle, usage tracking, chat toolbar buttons, reading data from Discord's
 * stores and picker, settings, the picker panel, and sending items.
 */
module.exports = class StickerViewer {
	constructor(meta) {
		this.meta = meta;
		this.buttonId = "sticker-viewer-btn";
		this.emojiButtonId = "sticker-viewer-emoji-btn";
		this.guildBrowserId = "sticker-viewer-guild-browser";
		this.observer = null;
		this.rafId = null;
		this.cleanups = new Set();
		this.store = new StickerStore(BdApi.Data, meta.name, STICKERS_KEY);
		this.emojiStore = new StickerStore(BdApi.Data, meta.name, EMOJIS_KEY);
		this.emojiCache = {};
		this.usage = new UsageTracker(BdApi.Data, meta.name);
		this.gifs = new GifService({
			favoritesMap: () =>
				StickerViewer.store("UserSettingsProtoStore")?.frecencyWithoutUserSettings?.favoriteGifs?.gifs,
			request: (path, query) => this.discordGet(path, query),
			locale: () => StickerViewer.store("LocaleStore")?.locale ?? "en-US",
		});
		this.gifObserver = null;
		this.favorites = { sticker: [], emoji: [] }; // fallback copy of Discord's favorite ids, harvested from its picker
		this.seenMessages = new Set();
		this.fluxActive = false;
		this.settings = { stickerSize: 160, emojiSize: 160, stickerColumns: 0, emojiColumns: 0, outlineForeign: true, outlineColor: "#f0b232", replaceButtons: false, iconStyle: "discord", renderMode: "lazy", preview: true, searchGrouped: false, skipEmbedWarning: false, previewMode: "corner", previewLocked: false, previewPos: null, panelSize: null, packs: { sticker: { order: [], hidden: [], items: {} }, emoji: { order: [], hidden: [], items: {} } } };
		this.stickerCacheLoad();
		this.inserter = new ChatInserter();
		this.sender = new StickerSender(this.inserter);
		this.sender.plugin = this;
		this.star = new FavoriteStar({
			isSaved: (id) => this.store.has(id) || this.emojiStore.has(id),
			onToggle: (sticker) => this.toggleSticker(sticker),
		});
	}

	// ───────── Lifecycle ─────────

	start() {
		try {
			this.loadSettings();
			this.store.load();
			this.emojiStore.load();
			this.emojiCacheLoad();
			this.usage.load();
			this.loadFavorites();
			this.startUsageTracking();
			this.injectButton();
			BdApi.DOM.addStyle("sticker-viewer-buttons", "[data-sv-hidden]{display:none !important;}");
			this.syncChatButtons();
			const onShortcut = (event) => this.handleShortcut(event);
			window.addEventListener("keydown", onShortcut, true);
			this.cleanups.add(() => window.removeEventListener("keydown", onShortcut, true));
			// Discord's own Stickers/Emojis picker tabs open this plugin's panel instead.
			const onNativeTab = (event) => this.handleNativeTab(event);
			const tabEvents = ["pointerdown", "mousedown", "pointerup", "mouseup", "click"];
			for (const type of tabEvents) window.addEventListener(type, onNativeTab, true);
			this.cleanups.add(() => tabEvents.forEach((type) => window.removeEventListener(type, onNativeTab, true)));
			this.backgroundTasks = this.createBackgroundTasks();
			this.observer = new MutationObserver(() => this.scheduleInject());
			this.observer.observe(document.body, { childList: true, subtree: true });
			this.patchContextMenus();
			this.star.mount();
			this.refreshOutlines();
		} catch (error) {
			console.error("[StickerViewer] Error in start():", error);
		}
	}

	stop() {
		this.cleanups.forEach((cleanup) => cleanup());
		this.cleanups.clear();
		this.usage.flush();
		this.star.unmount();
		try {
			BdApi.DOM.removeStyle("sticker-viewer-outline");
		} catch { /* without style */ }
		this.clearOutlines();
		this.observer?.disconnect();
		this.observer = null;
		if (this.rafId !== null) cancelAnimationFrame(this.rafId);
		this.rafId = null;
		this.backgroundTasks?.forEach((task) => task.cancel());
		this.backgroundTasks = null;
		this.closeModal();
		this.closeGuildBrowser();
		document.getElementById(this.buttonId)?.remove();
		document.getElementById(this.emojiButtonId)?.remove();
		this.showNativeButtons();
		BdApi.DOM.removeStyle("sticker-viewer-buttons");
	}

	// ───────── Context menu (alternative to the star) ─────────

	patchContextMenus() {
		const { ContextMenu } = BdApi;

		this.cleanups.add(
			ContextMenu.patch("message", (children, props) => {
				const group =
					children?.props?.children?.props?.children?.at(-1)?.props?.children?.at(0)?.props?.children ??
					children?.props?.children?.props?.children;
				this.addMenuItem(group, props?.target, (g, item) => g.push(item));
			})
		);

		this.cleanups.add(
			ContextMenu.patch("expression-picker", (children, props) => {
				const group = children?.props?.children?.props?.children;
				this.addMenuItem(group, props?.target, (g, item) => g.splice(1, 0, item));
			})
		);
	}

	/** Adds the save/remove entry to a context menu group when the target is a sticker or emoji. */
	addMenuItem(group, target, insert) {
		if (!Array.isArray(group)) return;

		// The same element can be a sticker or an emoji.
		const el = target instanceof Element ? target : target?.props?.children;
		const sticker = parseSticker(el) ?? parseEmoji(el);
		if (!sticker) return;

		const isEmoji = StickerViewer.isEmoji(sticker);
		const store = isEmoji ? this.emojiStore : this.store;
		const saved = store.has(sticker.id);

		insert(
			group,
			BdApi.ContextMenu.buildItem({
				type: "text",
				id: "sticker-viewer-toggle",
				label: saved
					? t("removeFromMine", { type: isEmoji ? "emoji" : "sticker" })
					: t("saveItem", { type: isEmoji ? "emoji" : "sticker" }),
				action: () => this.toggleSticker(sticker),
			})
		);
	}

	// ───────── Usage tracking (recent and most used) ─────────

	currentGuildId() {
		try {
			return StickerViewer.store("SelectedGuildStore")?.getGuildId?.() ?? null;
		} catch {
			return null;
		}
	}

	currentUserId() {
		try {
			return StickerViewer.store("UserStore")?.getCurrentUser?.()?.id ?? null;
		} catch {
			return null;
		}
	}

	/** Subscribes to Discord's events so everything you send counts, not only items sent from the panel. */
	startUsageTracking() {
		try {
			const { Webpack } = BdApi;
			const dispatcher =
				Webpack.getByKeys?.("subscribe", "dispatch", "unsubscribe") ??
				Webpack.getModule?.((m) => m && typeof m.subscribe === "function" && typeof m.dispatch === "function" && typeof m.unsubscribe === "function", { searchExports: true });
			if (!dispatcher) throw new Error("Dispatcher not found");

			const onMessage = (event) => this.handleMessageEvent(event);
			const onReaction = (event) => this.handleReactionEvent(event);
			dispatcher.subscribe("MESSAGE_CREATE", onMessage);
			dispatcher.subscribe("MESSAGE_REACTION_ADD", onReaction);
			this.fluxActive = true;
			this.cleanups.add(() => {
				try {
					dispatcher.unsubscribe("MESSAGE_CREATE", onMessage);
					dispatcher.unsubscribe("MESSAGE_REACTION_ADD", onReaction);
				} catch { /* no longer there */ }
				this.fluxActive = false;
			});
		} catch (error) {
			this.fluxActive = false;
			console.warn("[StickerViewer] No global usage tracking (only what is sent from the panel counts):", error);
		}
	}

	guildOfEvent(event, message) {
		const direct = message?.guild_id ?? message?.guildId ?? event?.guildId;
		if (direct) return String(direct);
		try {
			const channel = StickerViewer.store("ChannelStore")?.getChannel?.(event?.channelId ?? message?.channel_id);
			return channel?.guild_id ? String(channel.guild_id) : null;
		} catch {
			return null;
		}
	}

	handleMessageEvent(event) {
		const message = event?.message;
		if (!message || event.optimistic) return; // the confirmed message follows the optimistic one
		const me = this.currentUserId();
		if (!me || String(message.author?.id) !== String(me)) return;

		if (message.id) {
			if (this.seenMessages.has(message.id)) return;
			this.seenMessages.add(message.id);
			if (this.seenMessages.size > 300) this.seenMessages.delete(this.seenMessages.values().next().value);
		}

		const guildId = this.guildOfEvent(event, message);
		for (const used of extractUsages(message)) this.usage.record(used.kind, used, guildId);
		const gif = this.gifs.lookup(message.content);
		if (gif) this.usage.record("gif", gif, guildId);
	}

	handleReactionEvent(event) {
		const me = this.currentUserId();
		if (event?.optimistic) return; // the confirmed event follows
		if (!me || String(event?.userId) !== String(me) || !event?.emoji?.id) return;
		const id = String(event.emoji.id);
		this.usage.record(
			"emoji",
			{
				id,
				name: String(event.emoji.name ?? ""),
				url: `https://cdn.discordapp.com/emojis/${id}.${event.emoji.animated ? "gif" : "webp"}?size=160&quality=lossless`,
			},
			this.guildOfEvent(event, null)
		);
	}

	// ───────── Outlines for items missing from your collection ─────────

	/** Ids of everything in your collection (servers + saved), cached briefly because building it is expensive. */
	ownIds() {
		const now = Date.now();
		if (this._own && now - this._own.at < 30000) return this._own.set;

		const set = new Set();
		for (const getGroups of [() => this.guildGroups(), () => this.emojiGroups()]) {
			try {
				for (const group of getGroups()) for (const item of group.stickers) set.add(String(item.id));
			} catch { /* that source isn't available right now */ }
		}
		for (const id of this.store.items.keys()) set.add(String(id));
		for (const id of this.emojiStore.items.keys()) set.add(String(id));

		const prev = this._own?.set;
		const changed = !prev || prev.size !== set.size || [...set].some((id) => !prev.has(id));
		if (changed) this.outlineVersion = (this.outlineVersion ?? 0) + 1;
		this._own = { at: now, set };
		return set;
	}

	/** Flags message stickers/emojis you don't own with the data-sv-foreign attribute. */
	markForeign() {
		const nodes = document.querySelectorAll(CHAT_EXPR_SELECTOR);
		if (!this.settings.outlineForeign) return this.clearOutlines();

		const own = this.ownIds();
		const version = String(this.outlineVersion ?? 0);
		for (const el of nodes) {
			if (el.dataset.svV === version) continue; // already evaluated against the current id set
			el.dataset.svV = version;
			const item = el.matches(EMOJI_SELECTOR) ? parseEmoji(el) : parseSticker(el);
			if (item && !own.has(String(item.id))) el.setAttribute("data-sv-foreign", "1");
			else el.removeAttribute("data-sv-foreign");
		}
	}

	clearOutlines() {
		for (const el of document.querySelectorAll("[data-sv-foreign],[data-sv-v]")) {
			el.removeAttribute("data-sv-foreign");
			delete el.dataset.svV;
		}
	}

	/** Reapplies color and marks (when settings change or something is saved/removed). */
	refreshOutlines() {
		this._own = null;
		this.outlineVersion = (this.outlineVersion ?? 0) + 1;
		try {
			BdApi.DOM.removeStyle("sticker-viewer-outline");
			if (this.settings.outlineForeign) {
				const c = this.settings.outlineColor;
				BdApi.DOM.addStyle(
					"sticker-viewer-outline",
					`[data-sv-foreign="1"]{outline:2px solid ${c};border-radius:6px;}` +
						// Sticker: the outline goes INSIDE the image (its container clips anything that sticks out).
						`[data-sv-foreign="1"][data-type="sticker"]{outline-offset:-2px;}` +
						`[data-sv-foreign="1"][data-type="emoji"]{outline-offset:1px;border-radius:5px;}`
				);
			}
		} catch (error) {
			console.warn("[StickerViewer] Couldn't apply the outline style:", error);
		}
		this.markForeign();
	}

	// ───────── Saving and removing items ─────────

	/** Saves or removes an item; emojis go to their own store. */
	toggleSticker(item) {
		const isEmoji = StickerViewer.isEmoji(item);
		const store = isEmoji ? this.emojiStore : this.store;
		const label = isEmoji ? "emoji" : "sticker";

		if (store.has(item.id)) {
			store.remove(item.id);
			BdApi.UI.showToast(`"${item.name}" eliminado`, { type: "info" });
		} else if (store.add(item)) {
			BdApi.UI.showToast(t("saved", { name: item.name }), { type: "success" });
		} else {
			BdApi.UI.showToast(t("saveFailed", { type: label }), { type: "error" });
		}
		this.refreshOutlines();
	}

	/** Emojis and stickers share the same shape; the URL path tells them apart. */
	static isEmoji(item) {
		return /(cdn\.discordapp\.com|media\.discordapp\.net)\/emojis\//.test(item?.url ?? "");
	}

	// ───────── Chat toolbar buttons ─────────

	scheduleInject() {
		if (this.rafId !== null) return;
		this.rafId = requestAnimationFrame(() => {
			this.rafId = null;
			this.injectButton();
			this.syncChatButtons();
			this.backgroundTasks?.forEach((task) => task());
		});
	}

	/** Heavy work triggered by DOM changes, each with its own rate limit. */
	createBackgroundTasks() {
		const idle = globalThis.requestIdleCallback ?? ((callback) => callback());
		return [
			// While Discord's picker shows stickers and emojis, we copy them.
			createThrottle(() => {
				const added = this.harvestStickers() + this.harvestEmojis();
				if (added > 0) this.invalidateGroups();
			}, 300),
			createThrottle(() => this.markForeign(), 200),
			// Periodically records which server each known item belongs to.
			createThrottle(() => idle(() => this.backgroundTasks && this.syncOrigins()), 30000),
		];
	}

	injectButton() {
		if (document.getElementById(this.buttonId)) return;

		const toolbar = this.inserter
			.getTextbox()
			?.closest('[class*="channelTextArea"]')
			?.querySelector('[class*="buttons_"]');
		if (!toolbar) return;

		const button = this.el("button", {
			id: this.buttonId,
			type: "button",
			textContent: "Stickers",
			style: "background:#5865f2;color:#fff;border:none;padding:4px 8px;border-radius:4px;cursor:pointer;font-size:13px;margin-right:4px;",
		});
		button.dataset.svMode = "text";
		button.addEventListener("click", () => this.showStickerModal());
		toolbar.prepend(button);
	}

	/**
	 * Keeps the toolbar in sync with the "replace Discord's buttons" setting. When on,
	 * Discord's sticker and emoji buttons are hidden and replaced by icon buttons that open
	 * this panel (the GIF button stays). Originals are hidden only once ours exist, so the
	 * toolbar is never left without a button.
	 */
	syncChatButtons() {
		const replace = !!this.settings.replaceButtons;
		const main = document.getElementById(this.buttonId);

		if (!replace) {
			// Text mode: show the plain "Stickers" button and leave Discord's buttons untouched.
			document.getElementById(this.emojiButtonId)?.remove();
			if (main && main.dataset.svMode === "icon") main.remove(); // injectButton adds the text one
			if (main && main.dataset.svMode !== "icon") main.dataset.svMode = "text";
			return this.showNativeButtons();
		}

		// Replace mode: our buttons go right after Discord's originals (GIF · Stickers · Emojis).
		const natives = StickerViewer.nativeExpressionWrappers();
		if (!natives.sticker || !natives.emoji) return; // the toolbar isn't ready yet: keep the text button
		if (main?.dataset.svMode === "text") main.remove();

		const style = this.settings.iconStyle;
		const make = (id, kind, native, label, onClick, shell = native) => {
			let el = document.getElementById(id);
			// Rebuild if the style changed or the icon was lost in a Discord re-render.
			if (el && (el.dataset.svStyle !== style || !el.querySelector("[data-sv-icon]"))) {
				el.remove();
				el = null;
			}
			if (!el) {
				el = this.buildToolbarButton(shell, label, StickerViewer.toolbarIcon(kind, style));
				el.id = id;
				el.dataset.svMode = "icon";
				el.dataset.svStyle = style;
				el.addEventListener("click", onClick);
			}
			if (native.nextElementSibling !== el) native.after(el);
			native.setAttribute("data-sv-hidden", "1");
		};
		make(this.buttonId, "sticker", natives.sticker, "Stickers", () => this.togglePanel("stickers"));
		// Discord's emoji button is a sprite that's hard to copy: reuse the sticker button's shell.
		make(this.emojiButtonId, "emoji", natives.emoji, "Emojis", () => this.togglePanel("emojis"), natives.sticker);
	}

	/**
	 * The containers (".expression-picker-chat-input-button") of Discord's GIF, sticker and
	 * emoji buttons, and their inner buttons. Recognized by class or label, without touching ours.
	 * @returns {{gif?: HTMLElement, sticker?: HTMLElement, emoji?: HTMLElement, buttons: {gif?: HTMLElement, sticker?: HTMLElement, emoji?: HTMLElement}}}
	 */
	static nativeExpressionWrappers() {
		const out = { buttons: {} };
		for (const wrapper of document.querySelectorAll(".expression-picker-chat-input-button")) {
			if (wrapper.dataset.svOwn) continue;
			const button = wrapper.querySelector('[role="button"]') ?? wrapper;
			const text = `${button.getAttribute("aria-label") ?? ""} ${button.className} ${wrapper.className}`;
			const kind = /sticker|pegatina/i.test(text) ? "sticker" : /emoji/i.test(text) ? "emoji" : /\bgif\b/i.test(text) ? "gif" : null;
			if (kind && !out[kind]) {
				out[kind] = wrapper;
				out.buttons[kind] = button;
			}
		}
		return out;
	}

	/** Self-contained filled icons (no ids, masks or async content) for the "discord" style. */
	static FILLED_ICONS = Object.freeze({
		sticker:
			"M-7-10h14a3 3 0 0 1 3 3V1H5a4 4 0 0 0-4 4v5H-7a3 3 0 0 1-3-3V-7a3 3 0 0 1 3-3Z" +
			"M3 10V5a2 2 0 0 1 2-2h5Z",
		emoji:
			"M0-10a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-3.5 6.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm7 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z" +
			"M-4.9 2.1a1 1 0 0 1 1.4.1C-2.8 3-1.5 3.6 0 3.6s2.8-.6 3.5-1.4a1 1 0 1 1 1.5 1.3C4 4.8 2.1 5.6 0 5.6s-4-.8-5-2.1a1 1 0 0 1 .1-1.4Z",
	});

	/**
	 * Toolbar icon for a button kind in the chosen style.
	 * @param {"sticker" | "emoji"} kind
	 * @param {"discord" | "plugin"} style
	 * @param {number} [size]
	 * @returns {HTMLElement}
	 */
	static toolbarIcon(kind, style, size = 20) {
		let icon;
		if (style === "plugin") {
			icon = glyphIcon(kind === "emoji" ? "smile" : "sticker", size);
		} else {
			icon = document.createElement("span");
			icon.style.cssText = "display:flex;";
			icon.innerHTML =
				`<svg viewBox="-12 -12 24 24" width="${size}" height="${size}" aria-hidden="true" fill="currentColor">` +
				`<path fill-rule="evenodd" d="${StickerViewer.FILLED_ICONS[kind]}"/></svg>`;
		}
		icon.dataset.svIcon = kind;
		return icon;
	}

	/**
	 * Clones only the shell of Discord's button (same look and spacing) and puts our own icon in it.
	 * Discord's icon is never copied: it may not be drawn yet at the time of cloning.
	 * @param {HTMLElement} native
	 * @param {string} label
	 * @param {HTMLElement} icon
	 */
	buildToolbarButton(native, label, icon) {
		const wrapper = native.cloneNode(true);
		for (const el of [wrapper, ...wrapper.querySelectorAll("[id]")]) el.removeAttribute("id");
		wrapper.removeAttribute("data-sv-hidden"); // if the original was hidden, the copy isn't
		wrapper.removeAttribute("aria-describedby");
		wrapper.dataset.svOwn = "1";
		const button = wrapper.querySelector('[role="button"]') ?? wrapper;
		button.setAttribute("aria-label", label);
		button.setAttribute("aria-expanded", "false");
		button.removeAttribute("aria-controls");
		button.title = label;
		button.style.cursor = "pointer";
		for (const hidden of wrapper.querySelectorAll('[class*="hiddenVisually"]')) hidden.remove();
		const holder = button.querySelector('[class*="buttonWrapper"]') ?? button;
		holder.replaceChildren(icon);
		holder.style.cssText = "display:flex;align-items:center;justify-content:center;opacity:1;transform:none;";
		return wrapper;
	}

	// ───────── Discord picker interop ─────────

	/** Opens Discord's original picker on GIFs by pressing its toolbar button. */
	openNativeGif() {
		const button = StickerViewer.nativeExpressionWrappers().buttons.gif;
		if (button) return button.click();
		BdApi.UI.showToast(t("noGifButton"), { type: "error" });
	}

	/** Discord's expression picker (floating layer), or null. */
	static nativePickerLayer() {
		return document.querySelector('[class*="expressionPickerPositionLayer"]');
	}

	/** Closes Discord's picker: first with Escape; if still open, by pressing its toolbar buttons. */
	async closeNativePicker() {
		const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
		if (!StickerViewer.nativePickerLayer()) return;
		const key = { key: "Escape", code: "Escape", keyCode: 27, which: 27, bubbles: true, cancelable: true };
		document.dispatchEvent(new KeyboardEvent("keydown", key));
		await wait(120);
		if (!StickerViewer.nativePickerLayer()) return;
		for (const button of Object.values(StickerViewer.nativeExpressionWrappers().buttons)) {
			button.click();
			await wait(120);
			if (!StickerViewer.nativePickerLayer()) return;
		}
	}

	/**
	 * Redirects Discord's own "Stickers" and "Emojis" picker tabs to this panel.
	 * Every pointer event is swallowed (Discord may activate tabs on press or release)
	 * and the panel opens on click.
	 */
	handleNativeTab(event) {
		if (!this.settings.replaceButtons) return;
		const target = event.target instanceof Element ? event.target : null;
		const nativeTab = target?.closest?.("#sticker-picker-tab, #emoji-picker-tab");
		if (!nativeTab || !nativeTab.closest('[class*="expressionPicker"]')) return;
		event.preventDefault();
		event.stopImmediatePropagation();
		if (event.type !== "click") return;
		const tab = nativeTab.id === "emoji-picker-tab" ? "emojis" : "stickers";
		this.closeNativePicker().then(() => {
			this.closeGuildBrowser();
			this.showGuildBrowser(tab);
		});
	}

	/** Opens the panel on that tab; if already open on it, closes it. */
	togglePanel(tab) {
		const sameTab = this.openTab === tab && !!document.getElementById(this.guildBrowserId);
		this.closeGuildBrowser();
		if (!sameTab) this.showGuildBrowser(tab);
	}

	/**
	 * Ctrl/Cmd+E opens this panel instead of Discord's emoji picker. Registered on window
	 * in the capture phase so it runs before the app's own shortcuts.
	 */
	handleShortcut(event) {
		if (!this.settings.replaceButtons || event.shiftKey || event.altKey) return;
		if (!(event.ctrlKey || event.metaKey)) return;
		const tab = { KeyE: "emojis" }[event.code];
		if (!tab || !document.getElementById(this.buttonId)) return;

		event.preventDefault();
		event.stopImmediatePropagation();
		if (event.repeat) return;
		this.togglePanel(tab);
	}

	/** Loads Discord's frecency settings, where favorites live (normally loaded when its picker opens). */
	async loadDiscordFavorites() {
		try {
			const actions = BdApi.Webpack.getModule(
				(m) => m?.ProtoClass?.typeName?.endsWith?.(".FrecencyUserSettings"),
				{ searchExports: true }
			);
			this.frecencyActions = actions;
			await actions?.loadIfNecessary?.();
		} catch (error) {
			console.warn("[StickerViewer] Couldn't load favorites:", error);
		}
	}

	/** The button (even if hidden) that opens Discord's sticker or emoji picker. */
	findNativeButton(kind) {
		return StickerViewer.nativeExpressionWrappers().buttons[kind === "emoji" ? "emoji" : "sticker"] ?? null;
	}

	/**
	 * Opens Discord's picker, copies its Favorites category and closes it.
	 * @returns {Promise<string>} "" on success; otherwise the reason (to display it).
	 */
	async importFavorites(kind, { attempts = 20, delayMs = 150 } = {}) {
		const button = this.findNativeButton(kind);
		if (!button) return t("noNativeButton");

		const findPicker = () => document.querySelector('[class*="expressionPicker"]');
		const wait = () => new Promise((resolve) => setTimeout(resolve, delayMs));
		let labels = [];
		let found = false;
		try {
			button.click();
			for (let i = 0; i < attempts && !found; i++) {
				await wait();
				const picker = findPicker();
				if (!picker) continue;
				labels = [...picker.querySelectorAll('[role="rowgroup"]')].map(StickerViewer.groupLabel).filter(Boolean);
				found = this.harvestFavorites(picker, kind);
				if (kind === "sticker") this.harvestStickers();
				else this.harvestEmojis();
			}
			if (findPicker()) button.click();
		} catch (error) {
			console.warn("[StickerViewer] Importing favorites failed:", error);
			return t("importError", { error: error?.message ?? error });
		}
		if (found) return "";
		return labels.length > 0
			? t("noFavoritesShown", { labels: labels.slice(0, 5).join(", ") })
			: t("pickerNotOpened");
	}

	showNativeButtons() {
		for (const el of document.querySelectorAll("[data-sv-hidden]")) el.removeAttribute("data-sv-hidden");
	}

	/** GET to the Discord API with the client the app already uses. */
	async discordGet(path, query) {
		const isRest = (m) => m && ["get", "post", "put", "patch", "del"].every((k) => typeof m[k] === "function");
		this.restApi ??= BdApi.Webpack.getModule(isRest, { searchExports: true });
		if (!this.restApi) throw new Error("Discord HTTP client not found");
		const response = await this.restApi.get({ url: path, query });
		return response?.body;
	}

	// ───────── Reading server stickers from Discord's stores ─────────

	/**
	 * Reads every server's stickers straight from Discord's stores. Discord's picker hides
	 * other servers' stickers in channels without the external stickers permission, and that
	 * check can't be patched, so this panel lists them itself.
	 * @returns {{id: string, name: string, stickers: object[]}[]}
	 */
	guildStickers() {
		const guildStore = StickerViewer.store("GuildStore");
		const raw = StickerViewer.rawGuildStickers();

		if (raw.length === 0) {
			this.describeStickerStores("no store returned server stickers");
			return [];
		}

		const groups = [];
		for (const [guildId, stickers] of raw) {
			const items = stickers.map(StickerViewer.stickerToItem).filter(Boolean);
			if (items.length === 0) continue;

			let name = String(guildId);
			let icon = "";
			try {
				const guild = guildStore?.getGuild?.(guildId);
				name = guild?.name ?? name;
				// "a_..." hash = animated: request the PNG (first frame) so the rail doesn't animate.
				if (guild?.icon) icon = `https://cdn.discordapp.com/icons/${guildId}/${guild.icon}.png?size=64`;
			} catch { /* ignore */ }

			groups.push({ id: String(guildId), name, icon, stickers: items });
		}

		// Servers with more stickers first: that's where you usually search.
		groups.sort((a, b) => b.stickers.length - a.stickers.length);
		return groups;
	}

	/** Is `obj[name]` a function? (stores keep their methods on the prototype) */
	static fn(obj, name) {
		try {
			return typeof obj?.[name] === "function";
		} catch {
			return false;
		}
	}

	/** Store by name, with and without BD's `Stores` proxy. */
	static store(name) {
		try {
			const viaStores = (BdApi.Webpack.Stores ?? {})[name];
			if (viaStores) return viaStores;
		} catch { /* next route */ }
		try {
			return BdApi.Webpack.getStore?.(name) ?? null;
		} catch {
			return null;
		}
	}

	/** Whatever Discord returns (array, Map, Set, object) -> array. */
	static toArray(value) {
		if (!value) return [];
		if (Array.isArray(value)) return value;
		if (value instanceof Map || value instanceof Set) return [...value.values()];
		if (typeof value === "object") return Object.values(value);
		return [];
	}

	/** Stores that may know server stickers, without duplicates. */
	static stickerStores() {
		const found = [
			StickerViewer.store("StickersStore"),
			StickerViewer.store("GuildStickersStore"),
			Wp.byKeys("getAllGuildStickers"),
			Wp.byKeys("getStickersByGuildId"),
			Wp.byKeys("getStickerById", "getStickersByGuildId"),
		];

		// Any other store whose name mentions "sticker".
		try {
			for (const name of Object.keys(BdApi.Webpack.Stores ?? {})) {
				if (/sticker/i.test(name)) found.push(StickerViewer.store(name));
			}
		} catch { /* ignore */ }

		return [...new Set(found.filter(Boolean))];
	}

	/**
	 * [guildId, stickers[]] pairs for every server.
	 * 1. `getAllGuildStickers()` (a single call, O(stickers)).
	 * 2. `getStickersByGuildId(id)` per server.
	 * 3. Brute force over the methods (including prototype ones).
	 * @returns {[string, object[]][]}
	 */
	static rawGuildStickers() {
		const stores = StickerViewer.stickerStores();

		for (const store of stores) {
			if (!StickerViewer.fn(store, "getAllGuildStickers")) continue;
			try {
				const all = store.getAllGuildStickers();
				const entries = all instanceof Map ? [...all.entries()] : Object.entries(all ?? {});
				const pairs = entries
					.map(([id, list]) => [id, StickerViewer.toArray(list)])
					.filter(([, list]) => list.length > 0);
				if (pairs.length > 0) return pairs;
			} catch { /* next route */ }
		}

		const guildIds = StickerViewer.guildIds();
		if (guildIds.length === 0) return [];

		for (const store of stores) {
			if (!StickerViewer.fn(store, "getStickersByGuildId")) continue;
			const pairs = [];
			for (const id of guildIds) {
				try {
					const list = StickerViewer.toArray(store.getStickersByGuildId(id));
					if (list.length > 0) pairs.push([id, list]);
				} catch { /* server without stickers */ }
			}
			if (pairs.length > 0) return pairs;
		}

		// Last resort: try any method with a real server ID.
		for (const store of stores) {
			for (const [method] of Wp.entries(store)) {
				if (/^(set|delete|remove|clear|persist|initialize|add|get(All|Premium|Sticker(Pack|ById)))/i.test(method)) continue;
				if (!/sticker|guild/i.test(method)) continue;
				const pairs = [];
				for (const id of guildIds) {
					try {
						const list = StickerViewer.toArray(store[method](id));
						if (list.length > 0 && typeof list[0]?.id !== "undefined") pairs.push([id, list]);
					} catch { /* this method doesn't accept a guildId */ }
				}
				if (pairs.length > 0) return pairs;
			}
		}
		return [];
	}

	/** Server IDs, tolerant to method names and arrays/objects. */
	static guildIds() {
		for (const name of ["GuildStore", "SortedGuildStore"]) {
			const guildStore = StickerViewer.store(name);
			if (!guildStore) continue;

			for (const method of StickerViewer.GUILD_METHODS) {
				if (!StickerViewer.fn(guildStore, method)) continue;
				try {
					const result = guildStore[method]();
					const ids = Array.isArray(result)
						? result.map((g) => (typeof g === "object" ? g?.id : g)).filter(Boolean)
						: Object.keys(result ?? {});
					if (ids.length > 0) return ids;
				} catch { /* try the next one */ }
			}
		}
		return [];
	}

	/** Logs once which stores were found and what they expose, to diagnose missing stickers. */
	describeStickerStores(reason = "") {
		if (this._diagLogged) return;
		this._diagLogged = true;
		const describe = (store) => {
			if (!store) return "ausente";
			const methods = Wp.entries(store)
				.map(([name]) => name)
				.filter((name) => /sticker|guild/i.test(name))
				.slice(0, 15);
			return methods.join(",") || "no methods";
		};

		const stores = StickerViewer.stickerStores();
		console.info(
			`[StickerViewer] Diagnostics (${reason}): ` +
				`guildIds=${StickerViewer.guildIds().length} stickerStores=${stores.length} ` +
				stores.map((store, i) => `| #${i}{${describe(store)}}`).join(" ") +
				` | GuildStore{${describe(StickerViewer.store("GuildStore"))}}`
		);
	}

	static GUILD_METHODS = Object.freeze(["getGuildIds", "getGuilds", "getSortedGuilds"]);

	/** Categories that aren't a server: not grouped as one. */
	static NOT_GUILDS = new Set(["Favoritos", "Favorites", "Usado con frecuencia", "Frequently Used", ""]);

	// ───────── Harvest: copying what Discord's picker renders ─────────
	// Discord only renders other servers' stickers where you have permission. Whenever the
	// picker shows them, they're copied into a local cache so this panel keeps working in
	// any channel, including restricted ones.

	/** Loads the local sticker cache. */
	stickerCacheLoad() {
		try {
			this.stickerCache = BdApi.Data.load(this.meta.name, "sticker-cache") ?? {};
			if (typeof this.stickerCache !== "object" || !this.stickerCache) this.stickerCache = {};
		} catch {
			this.stickerCache = {};
		}
		return this.stickerCache;
	}

	/**
	 * Copies newly rendered picker stickers into the cache.
	 * @returns {number} how many were added
	 */
	harvestStickers() {
		if (!this.stickerCache) return 0;

		const picker = document.querySelector('[class*="expressionPicker"]');
		if (!picker) return 0;

		this.harvestFavorites(picker, "sticker");

		let added = 0;
		const nodes = picker.querySelectorAll("[data-type='sticker'],[data-type=\"sticker\"]");
		for (const node of nodes) {
			const data = node.dataset ?? {};
			const id = data.id;
			if (!id || !/^\d+$/.test(id) || this.stickerCache[id]) continue;

			const item = StickerViewer.stickerToItem({
				id,
				name: data.name ?? "",
				format_type: Number(data.formatType) || 1,
			});
			if (!item) continue; // LOTTIE: no direct URL

			this.stickerCache[id] = { ...item, guild: StickerViewer.guildOfSticker(node) };
			added += 1;
		}

		if (added > 0) {
			try {
				BdApi.Data.save(this.meta.name, "sticker-cache", this.stickerCache);
			} catch { /* ignore */ }
		}
		return added;
	}

	/** Title of a picker category (aria-label or visible header); handles English and Spanish labels. */
	static groupLabel(group) {
		if (!group) return "";
		const aria = group.querySelector?.('[aria-label^="Categoría:"], [aria-label^="Category:"]')?.getAttribute("aria-label") ?? "";
		const fromAria = aria.replace(/^(Categoría|Category):\s*/i, "").trim();
		if (fromAria) return fromAria;
		return group.querySelector?.('[class*="headerLabel"]')?.textContent?.trim() ?? "";
	}

	/** Discord categories that aren't a server (Favorites, Recent, Frequently Used...). */
	static isNonGuildLabel(label) {
		return StickerViewer.NOT_GUILDS.has(label) || /^(favou?rit|usad|recient|recent|frecuen|frequent)/i.test(label);
	}

	/** Name of the server an already rendered sticker belongs to. */
	static guildOfSticker(node) {
		const group = node.closest?.('[role="rowgroup"]');
		const label = StickerViewer.groupLabel(group);
		if (label) return StickerViewer.isNonGuildLabel(label) ? "" : label;

		// Emoji packs (Mochi...): the pack name is in its view title.
		const pack = node.closest?.('[class*="ojiPack"], [class*="itroEmoji"]');
		const title = pack?.querySelector?.('[role="heading"], h1, h2, h3, h4')?.textContent?.trim();
		return title ?? "";
	}

	// ───────── Discord's native favorites ─────────

	/** Item for a favorite that isn't in the known lists. */
	favoriteItem(kind, id) {
		try {
			if (kind === "emoji") {
				const emoji = StickerViewer.store("EmojiStore")?.getCustomEmojiById?.(id);
				const ext = emoji?.animated ? "gif" : "webp";
				return { id, name: emoji?.name ?? "", url: `https://cdn.discordapp.com/emojis/${id}.${ext}?size=160&quality=lossless` };
			}
			const sticker = StickerViewer.store("StickersStore")?.getStickerById?.(id);
			const item = sticker ? StickerViewer.stickerToItem(sticker) : null;
			if (item) return item;
		} catch { /* the generic URL is used */ }
		return { id, name: "", url: `https://media.discordapp.net/stickers/${id}.png?size=160` };
	}

	/** Favorite ids from Discord's settings (falling back to the ids copied from its picker), deduplicated. */
	discordFavorites(kind) {
		try {
			const data = StickerViewer.store("UserSettingsProtoStore")?.frecencyWithoutUserSettings;
			const read = (d) => (kind === "emoji" ? d?.favoriteEmojis?.emojis : d?.favoriteStickers?.stickerIds);
			let ids = read(data);
			if (!ids?.length) ids = read(this.frecencyActions?.getCurrentValue?.());
			// Unicode emojis come by name: only server ones (numeric id) matter here.
			const own = [...new Set(Array.from(ids ?? [], String))].filter((id) => /^\d+$/.test(id));
			console.info(
				`[StickerViewer] Favorites ${kind}: settings=${own.length}, picker=${this.favorites[kind].length}, ` +
					`data=${data ? Object.keys(data).join(",") : "not loaded"}`
			);
			if (own.length > 0) return own;
		} catch (error) {
			console.warn("[StickerViewer] Couldn't read Discord favorites:", error);
		}
		return this.favorites[kind];
	}

	loadFavorites() {
		try {
			const saved = BdApi.Data.load(this.meta.name, "favorites-v2");
			for (const kind of ["sticker", "emoji"]) {
				if (Array.isArray(saved?.[kind])) this.favorites[kind] = [...new Set(saved[kind].map(String))];
			}
		} catch { /* no favorites */ }
	}

	/**
	 * Ids of the Favorites category, found by screen position. The picker DOM can place
	 * several categories in one container, so the container can't be used as a boundary:
	 * the list is cut at the next header or at the first gap between rows.
	 * @returns {string[] | null} null if the category isn't visible
	 */
	static favoriteIds(root, selector) {
		const MAX_ROW_GAP = 24; // rows of one category are ~8px apart; a header takes more
		const headers = [...root.querySelectorAll('[class*="header"],[class*="Header"],[role="heading"]')]
			.filter((el) => el.textContent.trim() && !el.querySelector(selector))
			.map((el) => ({ text: el.textContent.trim(), rect: el.getBoundingClientRect() }))
			.filter(({ rect }) => rect.height > 0);

		const title = headers.find(({ text }) => /^favorit/i.test(text));
		if (!title) return null;
		const nextTop = Math.min(Infinity, ...headers.map((h) => h.rect.top).filter((top) => top >= title.rect.bottom - 1));

		const items = [...root.querySelectorAll(selector)]
			.map((node) => ({ id: node.dataset?.id, rect: node.getBoundingClientRect() }))
			.filter(({ rect }) => rect.height > 0 && rect.top >= title.rect.bottom - 2 && rect.top < nextTop)
			.sort((x, y) => x.rect.top - y.rect.top || x.rect.left - y.rect.left);

		const ids = new Set();
		let bottom = title.rect.bottom;
		for (const { id, rect } of items) {
			if (rect.top - bottom > MAX_ROW_GAP) break;
			bottom = Math.max(bottom, rect.bottom);
			if (/^\d+$/.test(id ?? "")) ids.add(id); // Unicode emojis have no numeric id
		}
		return [...ids];
	}

	/**
	 * If the picker shows Favorites, copies their ids.
	 * @returns {boolean} whether any were found
	 */
	harvestFavorites(root, kind) {
		const ids = StickerViewer.favoriteIds(root, kind === "emoji" ? EMOJI_SELECTOR : STICKER_SELECTOR);
		if (!ids?.length) return false;

		const prev = this.favorites[kind];
		if (prev.length === ids.length && prev.every((id, i) => id === ids[i])) return true;
		this.favorites[kind] = ids;
		this.saveFavorites();
		return true;
	}

	saveFavorites() {
		try {
			BdApi.Data.save(this.meta.name, "favorites-v2", this.favorites);
		} catch { /* ignore */ }
	}

	// ───────── Groups: Discord's data merged with the local copy ─────────

	/** All known stickers: Discord's stores first, then the local cache. */
	allStickers() {
		const map = new Map();

		// Discord's store is the reliable source (correct server name).
		for (const group of this.guildStickers()) {
			for (const item of group.stickers) {
				if (!map.has(item.id)) map.set(item.id, { ...item, guild: group.name, guildIcon: group.icon, guildId: group.id });
			}
		}
		// The cache copied from the picker only fills what the store doesn't know:
		// its server name comes from the DOM header and may be imprecise.
		for (const [id, item] of Object.entries(this.stickerCache ?? {})) {
			if (item && item.url && !map.has(id)) map.set(id, this.resolveGuild(item));
		}
		return [...map.values()];
	}

	/** Memoizes group building for a couple of seconds; it iterates every item of every server. */
	cachedGroups(kind, cache, build) {
		this.groupCache ??= new Map();
		const size = Object.keys(cache ?? {}).length;
		const hit = this.groupCache.get(kind);
		if (hit && hit.size === size && Date.now() - hit.at < 2500) return hit.value;
		const value = build();
		this.groupCache.set(kind, { at: Date.now(), size, value });
		return value;
	}

	invalidateGroups() {
		this.groupCache?.clear();
		this._own = null;
	}

	/** Sticker groups, one per server, for the panel's rail. */
	guildGroups() {
		return this.cachedGroups("sticker", this.stickerCache, () => this.buildGuildGroups());
	}

	buildGuildGroups() {
		const groups = new Map();
		for (const item of this.allStickers()) {
			const name = item.guild || MISC_GROUP;
			if (!groups.has(name)) groups.set(name, { id: "", icon: "", stickers: [] });
			const group = groups.get(name);
			if (!group.icon && item.guildIcon) group.icon = item.guildIcon;
			if (!group.id && item.guildId) group.id = item.guildId;
			group.stickers.push(item);
		}
		return [...groups.entries()]
			.map(([name, { id, icon, stickers }]) => ({ name, id, icon, stickers }))
			.sort((a, b) => b.stickers.length - a.stickers.length);
	}

	/** Current server name (if you're still in it); otherwise the stored one. */
	resolveGuild(item) {
		if (!item?.guildId) return item;
		try {
			const guild = StickerViewer.store("GuildStore")?.getGuild?.(item.guildId);
			if (guild?.name) return { ...item, guild: guild.name };
		} catch { /* keep the stored one */ }
		return item;
	}

	// ───────── Local copy maintenance ─────────

	/**
	 * Copies everything Discord's stores currently expose into the local cache, tagged with its
	 * server. If a server later deletes an item, the copy survives under its original server.
	 * Throttled to once every 30 s because the underlying queries are expensive.
	 */
	syncOrigins() {
		const now = Date.now();
		if (now - (this._syncAt ?? 0) < 30000) return;
		this._syncAt = now;

		let changedStickers = false;
		let changedEmojis = false;
		const sync = (cache, groups) => {
			let changed = false;
			for (const group of groups) {
				for (const item of group.stickers) {
					const prev = cache[item.id];
					if (!prev || prev.guild !== group.name || prev.guildIcon !== group.icon || prev.guildId !== group.id) {
						cache[item.id] = { ...item, guild: group.name, guildIcon: group.icon, guildId: group.id };
						changed = true;
					}
				}
			}
			return changed;
		};

		try { changedStickers = sync(this.stickerCache, this.guildStickers()); } catch { /* no data */ }
		try { changedEmojis = sync(this.emojiCache, this.emojiStores()); } catch { /* no data */ }

		try {
			if (changedStickers) BdApi.Data.save(this.meta.name, "sticker-cache", this.stickerCache);
			if (changedEmojis) BdApi.Data.save(this.meta.name, "emoji-cache", this.emojiCache);
		} catch { /* ignore */ }
	}

	/** Reassigns an item (e.g. one that ended up in "Misc") to the given server. */
	moveToGuild(item, target, repaint = () => {}) {
		const isEmoji = StickerViewer.isEmoji(item);
		const cache = isEmoji ? this.emojiCache : this.stickerCache;
		const base = cache[item.id] ?? { id: item.id, name: item.name, url: item.url };
		cache[item.id] = { ...base, guild: target.name, guildIcon: target.icon ?? "", guildId: target.id ?? "" };
		this.invalidateGroups();
		try {
			BdApi.Data.save(this.meta.name, isEmoji ? "emoji-cache" : "sticker-cache", cache);
		} catch { /* ignore */ }
		BdApi.UI.showToast(t("moved", { name: item.name, target: target.name }), { type: "success" });
		repaint();
	}

	/** Removes the local copy of an item that no longer exists in any server. */
	dropCached(item, repaint = () => {}) {
		const isEmoji = StickerViewer.isEmoji(item);
		const cache = isEmoji ? this.emojiCache : this.stickerCache;
		delete cache[item.id];
		this.invalidateGroups();
		try {
			BdApi.Data.save(this.meta.name, isEmoji ? "emoji-cache" : "sticker-cache", cache);
		} catch { /* ignore */ }
		BdApi.UI.showToast(t("dropped", { name: item.name }), { type: "info" });
		repaint();
	}

	/** Right-click menu on a "Misc" item. */
	openMoveMenu(event, item, groups, repaint) {
		try {
			const targets = groups.filter((g) => g.name && g.name !== MISC_GROUP);
			const entries = [];
			if (targets.length > 0) {
				entries.push({
					type: "submenu",
					label: t("moveToServer"),
					items: targets.map((g) => ({
						type: "text",
						label: g.name,
						action: () => this.moveToGuild(item, g, repaint),
					})),
				});
			}
			entries.push({
				type: "text",
				label: t("removeLocal"),
				danger: true,
				action: () => this.dropCached(item, repaint),
			});
			BdApi.ContextMenu.open(event, BdApi.ContextMenu.buildMenu(entries));
		} catch (error) {
			console.warn("[StickerViewer] Couldn't open the menu:", error);
		}
	}

	/** Store sticker -> item that can be saved/sent. null if unsupported. */
	static stickerToItem(sticker) {
		const id = String(sticker?.id ?? "");
		if (!/^\d+$/.test(id)) return null;

		const ext = STICKER_EXT[sticker.format_type ?? sticker.formatType ?? 1];
		if (!ext) return null; // LOTTIE (3): has no direct URL

		const url = `https://media.discordapp.net/stickers/${id}.${ext}?size=160&quality=lossless`;
		return { id, name: String(sticker.name ?? ""), url };
	}

	// ───────── Emojis ─────────

	/** Loads the local emoji cache (same idea as the sticker cache). */
	emojiCacheLoad() {
		try {
			this.emojiCache = BdApi.Data.load(this.meta.name, "emoji-cache") ?? {};
			if (typeof this.emojiCache !== "object" || !this.emojiCache) this.emojiCache = {};
		} catch {
			this.emojiCache = {};
		}
		return this.emojiCache;
	}

	/**
	 * Copies the emojis Discord's picker has rendered.
	 * Same criterion as stickers: the server name comes from the
	 * category header.
	 */
	harvestEmojis() {
		if (!this.emojiCache) return 0;

		// Regular picker + the Nitro emoji packs view (Mochi, etc.), which can
		// open apart from the picker. Discord class names carry suffixes, hence [class*=].
		const containers = document.querySelectorAll(
			'[class*="expressionPicker"], [class*="ojiPack"], [class*="itroEmoji"]'
		);
		if (containers.length === 0) return 0;
		for (const container of containers) this.harvestFavorites(container, "emoji");

		const nodes = new Set();
		for (const container of containers) {
			for (const node of container.querySelectorAll(EMOJI_SELECTOR)) nodes.add(node);
		}

		let added = 0;
		for (const node of nodes) {
			const id = node.dataset?.id;
			if (!id || !/^\d+$/.test(id)) continue;

			// Already cached: only backfill a missing server/pack name.
			const known = this.emojiCache[id];
			if (known) {
				if (!known.guild) {
					const guild = StickerViewer.guildOfSticker(node);
					if (guild) {
						known.guild = guild;
						added += 1;
					}
				}
				continue;
			}

			const item = parseEmoji(node);
			if (!item) continue;

			this.emojiCache[id] = { ...item, guild: StickerViewer.guildOfSticker(node) };
			added += 1;
		}

		if (added > 0) {
			try {
				BdApi.Data.save(this.meta.name, "emoji-cache", this.emojiCache);
			} catch { /* ignore */ }
		}
		return added;
	}

	/** All known emojis: Discord's stores, then the built-in Nitro packs, then the local cache. */
	allEmojis() {
		const map = new Map();

		for (const group of this.emojiStores()) {
			for (const item of group.stickers) {
				if (!map.has(item.id)) map.set(item.id, { ...item, guild: group.name, guildIcon: group.icon, guildId: group.id });
			}
		}
		// Built-in Nitro packs (all animated).
		for (const pack of NITRO_PACKS) {
			const icon = `https://cdn.discordapp.com/emojis/${pack.emojis[0][0]}.webp?size=44`;
			for (const [id, name] of pack.emojis) {
				if (map.has(id)) continue;
				map.set(id, {
					id,
					name,
					url: `https://cdn.discordapp.com/emojis/${id}.webp?size=96&animated=true`,
					guild: pack.name,
					guildIcon: icon,
				});
			}
		}
		for (const [id, item] of Object.entries(this.emojiCache ?? {})) {
			if (item && item.url && !map.has(id)) map.set(id, this.resolveGuild(item));
		}
		return [...map.values()];
	}

	/** Emoji groups per server, to draw them like stickers. */
	emojiGroups() {
		return this.cachedGroups("emoji", this.emojiCache, () => this.buildEmojiGroups());
	}

	buildEmojiGroups() {
		const groups = new Map();
		for (const item of this.allEmojis()) {
			const name = item.guild || MISC_GROUP;
			if (!groups.has(name)) groups.set(name, { id: "", icon: "", stickers: [] });
			const group = groups.get(name);
			if (!group.icon && item.guildIcon) group.icon = item.guildIcon;
			if (!group.id && item.guildId) group.id = item.guildId;
			group.stickers.push(item);
		}
		return [...groups.entries()]
			.map(([name, { id, icon, stickers }]) => ({ name, id, icon, stickers }))
			.sort((a, b) => b.stickers.length - a.stickers.length);
	}

	/** Emojis from all servers, read from Discord's stores. */
	emojiStores() {
		const guildIds = StickerViewer.guildIds();
		if (!guildIds.length) return [];

		const guildStore = StickerViewer.store("GuildStore");
		const raw = StickerViewer.rawEmojis();

		const groups = [];
		for (const guildId of guildIds) {
			const list = raw.get(String(guildId)) ?? raw.get(guildId) ?? [];
			const items = list.map((e) => StickerViewer.emojiToItem(e)).filter(Boolean);
			if (items.length === 0) continue;

			let name = String(guildId);
			let icon = "";
			try {
				const guild = guildStore?.getGuild?.(guildId);
				name = guild?.name ?? name;
				icon = guild?.icon
					? `https://cdn.discordapp.com/icons/${guildId}/${guild.icon}.${guild.icon.startsWith("a_") ? "gif" : "png"}?size=32`
					: "";
			} catch { /* ignore */ }

			groups.push({ id: String(guildId), name, icon, stickers: items });
		}
		return groups.sort((a, b) => b.stickers.length - a.stickers.length);
	}

	/** Store emoji -> item that can be saved/sent. null if unsupported. */
	static emojiToItem(emoji) {
		const id = String(emoji?.id ?? "");
		if (!/^\d+$/.test(id)) return null;

		const ext = emoji.animated ? "gif" : "webp";
		const url = `https://cdn.discordapp.com/emojis/${id}.${ext}?size=160&quality=lossless`;
		return { id, name: String(emoji.name ?? ""), url };
	}

	/**
	 * Emojis per guild. Same pattern as stickers: first the methods that
	 * return the whole map, then per guild, and finally brute force.
	 * @returns {Map<string, object[]>}
	 */
	static rawEmojis() {
		const stores = StickerViewer.emojiModules();
		const guildIds = StickerViewer.guildIds();

		// Route 1: full guildId -> emojis map.
		for (const store of stores) {
			for (const method of ["getAllGuildEmojis", "getEmojis", "getGuildEmojis", "getAllEmojis"]) {
				if (!StickerViewer.fn(store, method)) continue;
				try {
					const all = store[method]();
					const entries = all instanceof Map ? [...all.entries()] : Object.entries(all ?? {});
					const map = new Map();
					for (const [id, list] of entries) {
						const emojis = StickerViewer.toArray(list);
						if (emojis.length > 0) map.set(String(id), emojis);
					}
					if (map.size > 0) return map;
				} catch { /* next */ }
			}
		}

		// Route 1b: EmojiStore.getGuilds() -> { guildId: { emojis: [...] } }
		for (const store of stores) {
			if (!StickerViewer.fn(store, "getGuilds")) continue;
			try {
				const all = store.getGuilds();
				const entries = all instanceof Map ? [...all.entries()] : Object.entries(all ?? {});
				const map = new Map();
				for (const [id, g] of entries) {
					const emojis = StickerViewer.toArray(g?.emojis ?? g?._emojis);
					if (emojis.length > 0 && typeof emojis[0]?.id !== "undefined") map.set(String(id), emojis);
				}
				if (map.size > 0) return map;
			} catch { /* next */ }
		}

		if (guildIds.length === 0) return new Map();

		// Route 2: per server.
		for (const store of stores) {
			const withGuild = ["getGuildEmojis", "getEmojisForGuild", "getGuildEmoji"];
			const anyGuild = withGuild.find((m) => StickerViewer.fn(store, m));
			if (!anyGuild) continue;

			const map = new Map();
			for (const id of guildIds) {
				try {
					const list = StickerViewer.toArray(store[anyGuild](id));
					if (list.length > 0) map.set(String(id), list);
				} catch { /* server without emojis */ }
			}
			if (map.size > 0) return map;
		}

		// Route 3: brute force with a real server ID.
		for (const store of stores) {
			for (const [method] of Wp.entries(store)) {
				if (/^(set|delete|remove|clear|persist|initialize|add|get)/i.test(method) && !/guild/i.test(method)) continue;
				if (!/emoji|guild/i.test(method)) continue;

				const map = new Map();
				for (const id of guildIds) {
					try {
						const list = StickerViewer.toArray(store[method](id));
						if (list.length > 0 && typeof list[0]?.id !== "undefined") {
							map.set(String(id), list);
						}
					} catch { /* this method doesn't accept a guildId */ }
				}
				if (map.size > 0) return map;
			}
		}
		return new Map();
	}

	/** Modules that may contain server emojis. */
	static emojiModules() {
		const found = [
			StickerViewer.store("GuildEmojiStore"),
			StickerViewer.store("RawGuildEmojiStore"),
			Wp.byKeys("getAllGuildEmojis"),
			Wp.byKeys("getGuildEmojis"),
			Wp.byKeys("getEmojis", "getGuildEmojis"),
		];

		// Any other store whose name mentions "emoji" and isn't about packs.
		try {
			for (const name of Object.keys(BdApi.Webpack.Stores ?? {})) {
				if (/emoji/i.test(name) && !/pack|newly|top/i.test(name)) {
					found.push(StickerViewer.store(name));
				}
			}
		} catch { /* ignore */ }

		return [...new Set(found.filter(Boolean))];
	}

	// ───────── Settings: persistence and schema ─────────

	/** Valid Discord CDN sizes (square, in px). */
	static SIZE_CHOICES = Object.freeze([32, 48, 64, 96, 128, 160, 256, 320, 512]);

	/** Columns per row in the panel (0 = automatic based on width). */
	static COLUMN_CHOICES = Object.freeze([0, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20]);

	/** Loads saved settings, validating each field so corrupt or outdated data falls back to defaults. */
	loadSettings() {
		const defaults = { stickerSize: 160, emojiSize: 160, stickerColumns: 0, emojiColumns: 0, outlineForeign: true, outlineColor: "#f0b232", replaceButtons: false, iconStyle: "discord", renderMode: "lazy", preview: true, searchGrouped: false, skipEmbedWarning: false, previewMode: "corner", previewLocked: false, previewPos: null, panelSize: null, packs: { sticker: { order: [], hidden: [], items: {} }, emoji: { order: [], hidden: [], items: {} } } };
		this.settings = { ...defaults };
		try {
			const saved = BdApi.Data.load(this.meta.name, "settings");
			for (const key of ["stickerSize", "emojiSize"]) {
				const value = Number(saved?.[key]);
				if (StickerViewer.SIZE_CHOICES.includes(value)) this.settings[key] = value;
			}
			for (const key of ["stickerColumns", "emojiColumns"]) {
				const value = Number(saved?.[key]);
				if (StickerViewer.COLUMN_CHOICES.includes(value)) this.settings[key] = value;
			}
			if (typeof saved?.outlineForeign === "boolean") this.settings.outlineForeign = saved.outlineForeign;
			if (typeof saved?.replaceButtons === "boolean") this.settings.replaceButtons = saved.replaceButtons;
			if (["discord", "plugin"].includes(saved?.iconStyle)) this.settings.iconStyle = saved.iconStyle;
			if (typeof saved?.preview === "boolean") this.settings.preview = saved.preview;
			if (["lazy", "all"].includes(saved?.renderMode)) this.settings.renderMode = saved.renderMode;
			if (["corner", "cursor"].includes(saved?.previewMode)) this.settings.previewMode = saved.previewMode;
			if (typeof saved?.searchGrouped === "boolean") this.settings.searchGrouped = saved.searchGrouped;
			if (typeof saved?.skipEmbedWarning === "boolean") this.settings.skipEmbedWarning = saved.skipEmbedWarning;
			if (typeof saved?.previewLocked === "boolean") this.settings.previewLocked = saved.previewLocked;
			const finite = (n) => typeof n === "number" && Number.isFinite(n);
			if (finite(saved?.previewPos?.dx) && finite(saved?.previewPos?.dy)) this.settings.previewPos = { dx: saved.previewPos.dx, dy: saved.previewPos.dy };
			if (finite(saved?.panelSize?.w) && finite(saved?.panelSize?.h)) this.settings.panelSize = { w: saved.panelSize.w, h: saved.panelSize.h };
			this.settings.packs = { sticker: { order: [], hidden: [], items: {} }, emoji: { order: [], hidden: [], items: {} } };
			for (const kind of ["sticker", "emoji"]) {
				for (const field of ["order", "hidden"]) {
					const list = saved?.packs?.[kind]?.[field];
					if (Array.isArray(list)) this.settings.packs[kind][field] = list.filter((n) => typeof n === "string").map(migratePackName).slice(0, 2000);
				}
				const items = saved?.packs?.[kind]?.items;
				if (items && typeof items === "object") {
					for (const [name, ids] of Object.entries(items)) {
						if (Array.isArray(ids)) this.settings.packs[kind].items[migratePackName(name)] = ids.filter((id) => typeof id === "string").slice(0, 5000);
					}
				}
			}
			if (/^#[0-9a-f]{6}$/i.test(saved?.outlineColor ?? "")) this.settings.outlineColor = saved.outlineColor;
		} catch { /* the default values are used */ }
	}

	saveSettings() {
		try {
			BdApi.Data.save(this.meta.name, "settings", this.settings);
		} catch (error) {
			console.error("[StickerViewer] Couldn't save settings:", error);
		}
	}

	/** Enables or disables replacing Discord's toolbar buttons. */
	setReplaceButtons(enabled) {
		this.settings.replaceButtons = !!enabled;
		this.saveSettings();
		this.syncChatButtons();
	}

	/** A pack's items in the order you chose; unordered ones go last, as they came. */
	orderPackItems(kind, name, items) {
		const ids = this.settings.packs?.[kind]?.items?.[name];
		if (!ids?.length) return items;
		const rank = new Map(ids.map((id, i) => [id, i]));
		return [...items].sort((a, b) => {
			const ra = rank.get(a.id);
			const rb = rank.get(b.id);
			if (ra !== undefined && rb !== undefined) return ra - rb;
			if (ra !== undefined) return -1;
			if (rb !== undefined) return 1;
			return 0;
		});
	}

	/** Chat button icons: "discord" (filled, like Discord's) or "plugin" (outlined). */
	setIconStyle(style) {
		this.settings.iconStyle = style === "plugin" ? "plugin" : "discord";
		this.saveSettings();
		// Buttons are rebuilt with the new style.
		for (const id of [this.buttonId, this.emojiButtonId]) {
			const el = document.getElementById(id);
			if (el?.dataset.svMode === "icon") el.remove();
		}
		this.syncChatButtons();
	}

	/** Stores a setting and runs its effect, if any. */
	updateSetting(key, value, effect = () => {}) {
		this.settings[key] = value;
		this.saveSettings();
		effect();
	}

	/** Settings schema for SettingsForm: tabs, then groups, then controls. */
	settingsSchema({ onOutline, onLayout }) {
		const get = (key) => () => this.settings[key];
		const set = (key, effect) => (value) => this.updateSetting(key, value, effect);
		const setNumber = (key, effect) => (value) => this.updateSetting(key, Number(value), effect);
		const pair = (suffix, options, effect) =>
			[["Stickers", "sticker"], ["Emojis", "emoji"]].map(([label, kind]) => ({
				type: "select",
				label,
				options,
				get: get(`${kind}${suffix}`),
				set: setNumber(`${kind}${suffix}`, effect),
			}));

		return [
			{
				id: "send",
				label: t("tabSend"),
				groups: [
					{
						title: t("sendSize"),
						hint: t("sendSizeHint"),
						controls: pair("Size", StickerViewer.SIZE_CHOICES.map((px) => [px, `${px} px`])),
					},
				],
			},
			{
				id: "panel",
				label: t("tabPanel"),
				groups: [
					{
						title: t("columns"),
						controls: pair("Columns", StickerViewer.COLUMN_CHOICES.map((n) => [n, n === 0 ? t("automatic") : String(n)]), onLayout),
					},
					{
						title: t("performance"),
						hint: t("loadingHint"),
						controls: [
							{
								type: "select",
								label: t("loadingMode"),
								options: [["lazy", t("loadVisible")], ["all", t("loadAll")]],
								get: get("renderMode"),
								set: set("renderMode", onLayout),
							},
						],
					},
					{
						title: t("preview"),
						controls: [
							{ type: "toggle", label: t("enlargeOnHover"), get: () => this.settings.preview !== false, set: set("preview") },
							{
								type: "select",
								label: t("position"),
								options: [["corner", t("inCorner")], ["cursor", t("atCursor")]],
								get: get("previewMode"),
								set: set("previewMode"),
								enabled: () => this.settings.preview !== false,
							},
						],
					},
					{
						title: t("favorites"),
						controls: [
							{
								type: "button",
								label: t("reimport"),
								confirmLabel: t("confirmReimport"),
								run: () => {
									this.favorites = { sticker: [], emoji: [] };
									this.saveFavorites();
									onLayout(); // repaint: "Import from Discord" shows up again
								},
							},
						],
					},
				],
			},
			{
				id: "chat",
				label: t("tabChat"),
				groups: [
					{
						title: t("buttons"),
						controls: [
							{ type: "toggle", label: t("replaceDiscord"), get: get("replaceButtons"), set: (on) => this.setReplaceButtons(on) },
							{
								type: "select",
								label: t("icons"),
								options: [["discord", t("iconsDiscord")], ["plugin", t("iconsPlugin")]],
								get: get("iconStyle"),
								set: (style) => this.setIconStyle(style),
							},
						],
					},
					{
						title: t("outline"),
						controls: [
							{ type: "toggle", label: t("markMissing"), get: get("outlineForeign"), set: set("outlineForeign", onOutline) },
							{
								type: "color",
								label: t("color"),
								get: get("outlineColor"),
								preview: (color) => {
									this.settings.outlineColor = color;
									onOutline();
								},
								set: set("outlineColor", onOutline),
								enabled: () => this.settings.outlineForeign,
							},
						],
					},
					{
						title: t("links"),
						controls: [
							{ type: "toggle", label: t("warnNoEmbed"), get: () => !this.settings.skipEmbedWarning, set: (on) => this.updateSetting("skipEmbedWarning", !on) },
						],
					},
				],
			},
		];
	}

	/** Settings form; remembers the last opened tab during the session. */
	buildSettingsForm({ onOutline = () => this.refreshOutlines(), onLayout = () => {} } = {}) {
		return new SettingsForm().build(this.settingsSchema({ onOutline, onLayout }), {
			activeId: this.settingsTab,
			onTab: (id) => (this.settingsTab = id),
		});
	}

	/** Small settings window opened by the panel's gear. */
	buildSettingsPopover(callbacks) {
		const pop = this.el("div", {
			style:
				"position:absolute;top:46px;right:16px;z-index:5;display:none;box-sizing:border-box;width:280px;" +
				"max-width:calc(100% - 32px);max-height:calc(100% - 58px);overflow-y:auto;" +
				"padding:12px;border-radius:var(--radius-sm);border:1px solid var(--border-subtle);" +
				"background:var(--background-surface-higher);box-shadow:var(--shadow-high);",
		});
		pop.addEventListener("mousedown", (e) => e.stopPropagation());
		pop.append(this.buildSettingsForm(callbacks));
		return pop;
	}

	// ───────── Picker panel ─────────

	/** Server name of the open channel ("" in a DM or when unknown). */
	currentGuildName() {
		try {
			const id = StickerViewer.store("SelectedGuildStore")?.getGuildId?.();
			if (!id) return "";
			return String(StickerViewer.store("GuildStore")?.getGuild?.(id)?.name ?? "");
		} catch {
			return "";
		}
	}

	/** Embed permission: true/false, or null if it can't be determined (no indicator). */
	embedPermission() {
		try {
			const channelId = this.sender.getChannelId();
			const channel = channelId ? StickerViewer.store("ChannelStore")?.getChannel?.(channelId) : null;
			if (!channel) return null;

			// DMs and groups: there are no server permissions, links can be embedded.
			if (!(channel.guild_id ?? channel.guildId)) return true;

			const can = StickerViewer.store("PermissionStore")?.can?.(1n << 14n, channel); // EMBED_LINKS
			return typeof can === "boolean" ? can : null;
		} catch {
			return null;
		}
	}

	/**
	 * Asks for confirmation before posting a URL in a channel where links won't embed
	 * (unknown permission = no prompt). "Don't show again" is only saved on "Yes", so
	 * declining never turns into a silent send later.
	 * @returns {Promise<boolean>} true to go ahead with the send
	 */
	confirmEmbedlessSend() {
		if (this.settings.skipEmbedWarning || this.embedPermission() !== false) return Promise.resolve(true);
		if (typeof BdApi.UI.showConfirmationModal !== "function") {
			BdApi.UI.showToast(t("embedWarning"), { type: "warning", timeout: 8000 });
			return Promise.resolve(true);
		}

		return new Promise((resolve) => {
			const h = BdApi.React.createElement;
			let dontShowAgain = false;
			const icon = (name, size, color = "inherit") =>
				h("span", { style: { display: "flex", flex: "none", color }, dangerouslySetInnerHTML: { __html: glyphMarkup(name, size) } });
			const reason = (name, text) =>
				h("div", { style: { display: "flex", alignItems: "center", gap: "10px" } }, icon(name, 18), h("span", null, text));
			const content = h(
				"div",
				{ style: { display: "flex", flexDirection: "column", gap: "16px", color: "var(--text-default)" } },
				h(
					"div",
					{ style: { display: "flex", alignItems: "center", gap: "12px", fontSize: "15px", lineHeight: 1.4 } },
					icon("linkOff", 32, "var(--text-feedback-warning)"),
					h("span", null, t("embedWarning"))
				),
				h(
					"div",
					{
						style: {
							display: "flex",
							flexDirection: "column",
							gap: "10px",
							padding: "12px",
							borderRadius: "var(--radius-sm)",
							background: "var(--background-mod-subtle)",
							color: "var(--text-muted)",
							fontSize: "13px",
						},
					},
					reason("trend", t("embedReasonLevel")),
					reason("mute", t("embedReasonMute"))
				),
				h(
					"div",
					{ style: { display: "flex", alignItems: "center", gap: "8px", fontWeight: 600 } },
					icon("send", 18),
					t("embedSendAnyway")
				),
				h(
					"label",
					{ style: { display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "14px" } },
					h("input", {
						type: "checkbox",
						style: { width: "16px", height: "16px", margin: 0, cursor: "pointer" },
						onChange: (event) => {
							dontShowAgain = event.target.checked;
						},
					}),
					t("dontShowAgain")
				)
			);
			const decline = () => resolve(false); // also covers closing the modal with Esc
			BdApi.UI.showConfirmationModal(t("embedModalTitle"), content, {
				confirmText: t("yes"),
				cancelText: t("no"),
				onConfirm: () => {
					if (dontShowAgain) this.updateSetting("skipEmbedWarning", true);
					resolve(true);
				},
				onCancel: decline,
				onClose: decline,
			});
		});
	}

	/** Indicator color according to the embed permission (or null if ignored). */
	embedNoticeColor() {
		const allowed = this.embedPermission();
		if (allowed === null) return null;
		return allowed ? "var(--text-feedback-positive)" : "var(--text-feedback-warning)";
	}

	/**
	 * Builds and shows the picker panel: a replica of Discord's expression picker with GIF,
	 * sticker and emoji tabs. Everything lives in this one closure so the pieces can share
	 * state (active tab, edit mode, sections); `paint` rebuilds the whole list and is the
	 * single place that renders groups.
	 * @param {"stickers" | "emojis"} [initialTab]
	 */
	showGuildBrowser(initialTab = "stickers") {
		if (document.getElementById(this.guildBrowserId)) return;

		// ─── Overlay and panel shell ───
		// Transparent catcher: only used to close on outside clicks.
		const overlay = this.el("div", {
			id: this.guildBrowserId,
			style: "position:fixed;inset:0;z-index:10001;background:transparent;",
		});
		overlay.addEventListener("mousedown", (e) => {
			if (e.target === overlay) this.closeGuildBrowser();
		});

		// Measurements taken from Discord's real picker (--custom-* variables).
		const panel = this.el("div", {
			style:
				"position:fixed;display:flex;flex-direction:column;overflow:hidden;box-sizing:border-box;" +
				"width:970px;max-width:calc(100vw - 16px);height:490px;" +
				"background:var(--background-surface-high);color:var(--text-default);" +
				"border:1px solid var(--border-subtle);border-radius:var(--radius-sm);" +
				"box-shadow:var(--shadow-high);font-family:var(--font-primary);",
		});
		this.guildBrowserPanel = panel;

		// Resize handle, like the original picker: left and top edges (the panel
		// is anchored bottom right). Double click on a handle = default size.
		const addResizeHandle = (cursor, style, horizontal, vertical) => {
			const handle = this.el("div", { style: `position:absolute;z-index:6;cursor:${cursor};${style}` });
			handle.addEventListener("dblclick", () => {
				this.settings.panelSize = null;
				this.saveSettings();
				this.placeGuildBrowser();
			});
			handle.addEventListener("pointerdown", (e) => {
				if (e.button !== 0) return;
				e.preventDefault();
				e.stopPropagation();
				handle.setPointerCapture(e.pointerId);
				const rect = panel.getBoundingClientRect();
				const start = { x: e.clientX, y: e.clientY, w: rect.width, h: rect.height };
				const move = (ev) => {
					this.settings.panelSize = {
						w: horizontal ? Math.round(start.w + (start.x - ev.clientX)) : (this.settings.panelSize?.w ?? start.w),
						h: vertical ? Math.round(start.h + (start.y - ev.clientY)) : (this.settings.panelSize?.h ?? start.h),
					};
					this.placeGuildBrowser();
				};
				const up = () => {
					handle.removeEventListener("pointermove", move);
					handle.removeEventListener("pointerup", up);
					handle.removeEventListener("pointercancel", up);
					this.saveSettings();
				};
				handle.addEventListener("pointermove", move);
				handle.addEventListener("pointerup", up);
				handle.addEventListener("pointercancel", up);
			});
			panel.append(handle);
		};
		addResizeHandle("ew-resize", "left:0;top:12px;bottom:0;width:6px;", true, false);
		addResizeHandle("ns-resize", "top:0;left:12px;right:0;height:6px;", false, true);
		addResizeHandle("nwse-resize", "top:0;left:0;width:12px;height:12px;", true, true);

		// ─── Tabs and toolbar ───
		const TAB_STICKERS = "stickers";
		const TAB_EMOJIS = "emojis";
		const TAB_GIFS = "gifs";
		let tab = [TAB_EMOJIS].includes(initialTab) ? initialTab : TAB_STICKERS;
		let editMode = false; // pack editing (hide / reorder) in place
		this.openTab = tab;
		const placeholderFor = (key) =>
			t(key === TAB_GIFS ? "searchGifs" : key === TAB_EMOJIS ? "searchEmoji" : "searchSticker");

		const embedAllowed = this.embedPermission(); // true / false / null (unknown)

		// Settings gear at the right edge of the tab bar.
		const settingsPop = this.buildSettingsPopover({
			onOutline: () => this.refreshOutlines(),
			onLayout: () => paint(true),
		});
		const gear = this.el("div", {
			title: t("settings"),
			style:
				"flex:none;margin-left:auto;width:28px;height:28px;display:flex;align-items:center;" +
				"justify-content:center;border-radius:50%;cursor:pointer;color:var(--interactive-text-default);",
		});
		{
			const svg = document.createElementNS(FavoriteStar.SVG_NS, "svg");
			svg.setAttribute("viewBox", "0 0 24 24");
			svg.setAttribute("width", "18");
			svg.setAttribute("height", "18");
			const path = document.createElementNS(FavoriteStar.SVG_NS, "path");
			path.setAttribute("fill", "currentColor");
			path.setAttribute(
				"d",
				"M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"
			);
			svg.append(path);
			gear.append(svg);
		}
		gear.addEventListener("mousedown", (e) => e.stopPropagation());
		gear.addEventListener("click", () => {
			settingsPop.style.display = settingsPop.style.display === "none" ? "block" : "none";
		});

		const tabBar = this.el("div", {
			style: "flex:none;display:flex;align-items:center;gap:4px;padding:12px 16px 0;",
		});

		const paintTabs = () => {
			tabBar.replaceChildren();
			for (const [key, label] of [
				[TAB_GIFS, "GIFs"],
				[TAB_STICKERS, "Stickers"],
				[TAB_EMOJIS, "Emojis"],
			]) {
				const active = tab === key;
				const button = this.el("div", {
					textContent: label,
					style:
						"flex:none;padding:6px 14px;border-radius:var(--radius-xs);cursor:pointer;" +
						"font-size:13px;font-weight:var(--font-weight-semibold);user-select:none;" +
						(active
							? "background:var(--interactive-background-selected);color:var(--interactive-text-active);"
							: "background:var(--bg-surface-raised);color:var(--interactive-text-default);"),
				});
				button.addEventListener("click", () => {
					// GIFs: our panel closes and Discord's original picker opens.
					if (key === TAB_GIFS) {
						this.closeGuildBrowser();
						this.openNativeGif();
						return;
					}
					if (tab === key) return;
					tab = key;
					this.openTab = key;
					search.placeholder = placeholderFor(key);
					paintTabs();
					showInspector(null);
					paint();
				});
				tabBar.append(button);

				// Dot next to "Emojis": green = you can send URLs with preview (embed); orange = no.
				if (key === TAB_EMOJIS && embedAllowed !== null) {
					tabBar.append(
						this.el("span", {
							title: embedAllowed
								? t("embedAllowed")
								: t("embedDenied"),
							style:
								"flex:none;align-self:center;width:8px;height:8px;margin-left:4px;border-radius:50%;" +
								`background:${embedAllowed ? "#23a55a" : "#f0803c"};`,
						})
					);
				}
			}
			const grouped = !!this.settings.searchGrouped;
			const folderButton = this.el("div", {
				title: grouped
					? t("groupedOn")
					: t("groupedOff"),
				style:
					"flex:none;margin-left:auto;width:32px;height:30px;display:flex;align-items:center;justify-content:center;" +
					"border-radius:var(--radius-xs);cursor:pointer;" +
					(grouped
						? "background:var(--interactive-background-selected);color:var(--interactive-text-active);"
						: "background:var(--bg-surface-raised);color:var(--interactive-text-default);"),
			});
			folderButton.append(glyphIcon("folder", 18));
			folderButton.addEventListener("click", () => {
				this.settings.searchGrouped = !this.settings.searchGrouped;
				this.saveSettings();
				paintTabs();
				paint(true);
			});
			const editButton = this.el("div", {
				textContent: t(editMode ? "done" : "edit"),
				title: t("editTitle"),
				style:
					"flex:none;margin-left:6px;padding:6px 12px;border-radius:var(--radius-xs);cursor:pointer;" +
					"font-size:13px;font-weight:var(--font-weight-semibold);user-select:none;" +
					(editMode
						? "background:#5865f2;color:#fff;"
						: "background:var(--bg-surface-raised);color:var(--interactive-text-default);"),
			});
			editButton.addEventListener("click", () => {
				editMode = !editMode;
				paintTabs();
				showInspector(null);
				syncPreviewEdit();
				paint();
			});
			gear.style.marginLeft = "8px";
			tabBar.append(folderButton, editButton, gear);
		};
		paintTabs();
		panel.append(tabBar, settingsPop);
		panel.addEventListener("mousedown", () => (settingsPop.style.display = "none"));

		// ─── Header: search box ───
		const header = this.el("div", { style: "flex:none;display:flex;align-items:center;gap:8px;padding:16px 16px 8px;" });
		const search = this.el("input", {
			type: "text",
			placeholder: placeholderFor(tab),
			spellcheck: false,
			style:
				"flex:1;min-width:0;box-sizing:border-box;height:var(--control-input-height-sm);padding:0 12px;" +
				"border-radius:var(--radius-xs);border:1px solid var(--input-border-default);" +
				"background:var(--input-background-default);color:var(--input-text-default);" +
				"outline:none;font-size:14px;font-family:inherit;",
		});
		search.addEventListener("focus", () => (search.style.borderColor = "var(--input-border-active)"));
		search.addEventListener("blur", () => (search.style.borderColor = "var(--input-border-default)"));
		header.append(search);

		// ─── Body: server rail + sectioned list ───
		const body = this.el("div", { style: "display:flex;flex:1;min-height:0;" });
		const rail = this.el("div", {
			style:
				"flex:none;width:48px;box-sizing:border-box;overflow-y:auto;padding:8px 0;" +
				"display:flex;flex-direction:column;align-items:center;gap:8px;scrollbar-width:none;",
		});
		const list = this.el("div", {
			style:
				"position:relative;flex:1;min-width:0;overflow-y:auto;padding:0 0 8px 8px;scrollbar-gutter:stable;" +
				"scrollbar-width:thin;scrollbar-color:var(--scrollbar-thin-thumb) var(--scrollbar-thin-track);",
		});
		body.append(rail, list);

		// ─── Inspector bar ───
		const inspector = this.el("div", {
			style:
				"flex:none;height:var(--custom-expression-picker-constants-expression-picker-inspector-bar-height);" +
				"box-sizing:border-box;display:flex;align-items:center;gap:12px;padding:0 16px;" +
				"border-top:1px solid var(--border-subtle);background:var(--background-surface-higher);",
		});
		const inspectorImg = this.el("img", {
			style: "width:32px;height:32px;object-fit:contain;display:none;flex:none;",
		});
		const inspectorText = this.el("div", {
			style: "min-width:0;display:flex;flex-direction:column;justify-content:center;line-height:1.2;",
		});
		inspector.append(inspectorImg, inspectorText);

		// ─── Hover preview card ───
		// A floating card over the panel's top-right corner, outside the list so it doesn't cover
		// neighbouring items. Without room above, it goes to the right of the panel or inside the header.
		const preview = this.el("div", {
			style:
				"position:fixed;z-index:10002;display:none;visibility:hidden;pointer-events:none;box-sizing:border-box;" +
				"width:176px;padding:8px;text-align:center;background:var(--background-surface-high);" +
				"border:1px solid var(--border-subtle);border-radius:var(--radius-sm);box-shadow:var(--shadow-high);",
		});
		const previewImg = this.el("img", { draggable: false, style: "width:160px;height:160px;object-fit:contain;display:block;" });
		const previewPlaceholder = this.el("div", {
			style: "display:none;width:160px;height:160px;align-items:center;justify-content:center;color:var(--text-muted);",
		});
		previewPlaceholder.append(glyphIcon("smile", 72));
		const previewName = this.el("div", {
			style: "margin-top:6px;font-size:13px;font-weight:var(--font-weight-semibold);color:var(--text-strong);" +
				"white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",
		});
		const previewGuild = this.el("div", {
			style: "font-size:12px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",
		});
		// Tools (edit mode only): lock the position or go back to automatic.
		const previewTools = this.el("div", { style: "display:none;gap:6px;margin-top:8px;justify-content:center;" });
		const toolButton = (onClick) => {
			const b = this.el("button", {
				type: "button",
				style: "padding:4px 8px;border:none;border-radius:var(--radius-xs);cursor:pointer;font-size:12px;" +
					"background:var(--bg-surface-raised);color:var(--interactive-text-default);",
			});
			b.addEventListener("click", onClick);
			return b;
		};
		const lockButton = toolButton(() => {
			if (!this.settings.previewLocked && !this.settings.previewPos) saveDraggedPosition();
			this.settings.previewLocked = !this.settings.previewLocked;
			this.saveSettings();
			syncPreviewEdit();
		});
		const autoButton = toolButton(() => {
			this.settings.previewPos = null;
			this.settings.previewLocked = false;
			this.saveSettings();
			syncPreviewEdit();
		});
		autoButton.textContent = t("automaticPosition");
		const modeButton = toolButton(() => {
			this.settings.previewMode = this.settings.previewMode === "cursor" ? "corner" : "cursor";
			this.saveSettings();
			syncPreviewEdit();
		});
		previewTools.style.flexWrap = "wrap";
		previewTools.append(lockButton, autoButton, modeButton);
		preview.append(previewImg, previewPlaceholder, previewName, previewGuild, previewTools);

		const lastMouse = { x: 0, y: 0 };
		/** Places the card: at the saved position (if locked or being edited) or automatically. */
		const placePreview = () => {
			const rect = panel.getBoundingClientRect();
			const w = preview.offsetWidth;
			const h = preview.offsetHeight;
			const saved = this.settings.previewPos;
			let left;
			let top;
			if (this.settings.previewMode === "cursor" && !editMode) {
				// Beside the cursor, on the side of the panel with more room, so it never overflows.
				const gap = 18;
				left = lastMouse.x < rect.left + rect.width / 2 ? lastMouse.x + gap : lastMouse.x - w - gap;
				top = lastMouse.y - h / 2;
			} else if (this.settings.previewMode !== "cursor" && saved && (this.settings.previewLocked || editMode)) {
				left = rect.right + saved.dx;
				top = rect.top + saved.dy;
			} else {
				left = rect.right - w;
				top = rect.top - h - 8;
				if (top < 8) {
					if (rect.right + 8 + w <= window.innerWidth) {
						left = rect.right + 8; // right of the panel
						top = rect.top;
					} else {
						left = rect.right - w - 12; // inside, over the header
						top = rect.top + 8;
					}
				}
			}
			preview.style.left = `${Math.max(8, Math.min(left, window.innerWidth - w - 8))}px`;
			preview.style.top = `${Math.max(8, Math.min(top, window.innerHeight - h - 8))}px`;
		};
		const saveDraggedPosition = () => {
			const rect = panel.getBoundingClientRect();
			this.settings.previewPos = {
				dx: Math.round(parseFloat(preview.style.left) - rect.right),
				dy: Math.round(parseFloat(preview.style.top) - rect.top),
			};
			this.saveSettings();
		};

		/** Edit mode: the card stays visible with a sample, can be dragged and locked. */
		const syncPreviewEdit = () => {
			if (!editMode) {
				previewImg.style.display = "block";
				previewPlaceholder.style.display = "none";
				previewTools.style.display = "none";
				preview.style.pointerEvents = "none";
				preview.style.cursor = "";
				preview.style.display = "none";
				return;
			}
			const cursorMode = this.settings.previewMode === "cursor";
			const locked = !!this.settings.previewLocked && !cursorMode;
			previewImg.style.display = "none";
			previewPlaceholder.style.display = "flex";
			previewName.textContent = t("preview");
			previewGuild.textContent = t(cursorMode ? "followsCursor" : locked ? "positionLocked" : "dragToMove");
			lockButton.textContent = locked ? `🔓 ${t("unlock")}` : `🔒 ${t("lock")}`;
			lockButton.style.display = autoButton.style.display = cursorMode ? "none" : "";
			modeButton.textContent = t(cursorMode ? "modeCursor" : "modeCorner");
			previewTools.style.display = "flex";
			preview.style.pointerEvents = "auto";
			preview.style.cursor = locked || cursorMode ? "default" : "move";
			preview.style.visibility = "hidden";
			preview.style.display = "block";
			placePreview();
			preview.style.visibility = "visible";
		};
		preview.addEventListener("pointerdown", (e) => {
			if (!editMode || this.settings.previewMode === "cursor" || this.settings.previewLocked || e.button !== 0 || e.target.closest("button")) return;
			e.preventDefault();
			preview.setPointerCapture(e.pointerId);
			const startX = e.clientX;
			const startY = e.clientY;
			const startLeft = parseFloat(preview.style.left);
			const startTop = parseFloat(preview.style.top);
			const move = (ev) => {
				preview.style.left = `${Math.max(8, Math.min(startLeft + ev.clientX - startX, window.innerWidth - preview.offsetWidth - 8))}px`;
				preview.style.top = `${Math.max(8, Math.min(startTop + ev.clientY - startY, window.innerHeight - preview.offsetHeight - 8))}px`;
			};
			const up = () => {
				preview.removeEventListener("pointermove", move);
				preview.removeEventListener("pointerup", up);
				preview.removeEventListener("pointercancel", up);
				saveDraggedPosition();
			};
			preview.addEventListener("pointermove", move);
			preview.addEventListener("pointerup", up);
			preview.addEventListener("pointercancel", up);
		});
		let followFrame = 0;
		panel.addEventListener("mousemove", (e) => {
			lastMouse.x = e.clientX;
			lastMouse.y = e.clientY;
			if (editMode || this.settings.previewMode !== "cursor" || preview.style.display !== "block" || followFrame) return;
			followFrame = requestAnimationFrame(() => {
				followFrame = 0;
				placePreview();
			});
		});
		panel.addEventListener("sv-resized", () => {
			if (editMode && preview.style.display !== "none") placePreview();
		});

		const updatePreview = (item, guild) => {
			if (editMode) return;
			if (!item || this.settings.preview === false) {
				preview.style.display = "none";
				return;
			}
			previewImg.style.display = "block";
			previewPlaceholder.style.display = "none";
			previewTools.style.display = "none";
			// Request a larger size so the enlarged preview isn't pixelated.
			previewImg.src = /^https:\/\/(cdn\.discordapp\.com|media\.discordapp\.net)\//.test(item.url)
				? item.url.replace(/([?&])size=\d+/, "$1size=160")
				: item.url;
			previewName.textContent = item.name || (tab === TAB_EMOJIS ? "emoji" : "sticker");
			previewGuild.textContent = guild ?? "";
			preview.style.visibility = "hidden";
			preview.style.display = "block";
			placePreview();
			preview.style.visibility = "visible";
		};

		const showInspector = (item, guild) => {
			updatePreview(item, guild);
			inspectorText.replaceChildren();
			if (!item) {
				inspectorImg.style.display = "none";
				inspectorText.append(
					this.el("div", {
						textContent: editMode
							? t("editHelp")
							: t("clickHelp") + (tab === TAB_GIFS ? "" : t("favoriteHelp")),
						style: "font-size:14px;color:var(--text-muted);",
					})
				);
				return;
			}
			const thumb = item.kind === "gif" ? item.thumb : item.url;
			if (thumb) inspectorImg.src = thumb;
			inspectorImg.style.display = thumb ? "block" : "none";
			inspectorText.append(
				this.el("div", {
					textContent: item.name || (tab === TAB_EMOJIS ? "emoji" : "sticker"),
					style:
						"font-size:14px;font-weight:var(--font-weight-semibold);color:var(--text-strong);" +
						"white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",
				}),
				this.el("div", {
					textContent: guild,
					style:
						"font-size:12px;color:var(--text-muted);white-space:nowrap;" +
						"overflow:hidden;text-overflow:ellipsis;",
				})
			);
		};
		showInspector(null);

		panel.append(header);
		panel.append(body, inspector);
		overlay.append(panel, preview);
		document.body.append(overlay);
		document.addEventListener("keydown", this.onBrowserKeyDown);

		// ─── Rail navigation and layout ───
		/** @type {{name: string, section: HTMLElement, button: HTMLElement}[]} */
		let sections = [];
		let activeName = null;

		const setActive = (name) => {
			if (name === activeName) return;
			activeName = name;
			for (const s of sections) {
				const on = s.name === name;
				s.button.style.borderRadius = on ? "var(--radius-sm)" : "50%";
				s.button.style.background = on
					? "var(--interactive-background-selected)"
					: "var(--bg-surface-raised)";
				s.button.style.color = on ? "var(--interactive-text-active)" : "var(--interactive-text-default)";
			}
		};

		// Scroll-spy: highlights the rail button of the section at the top of the list.
		const onScroll = () => {
			if (sections.length === 0) return;
			const top = list.scrollTop + 4;
			let current = sections[0];
			for (const s of sections) {
				if (s.section.offsetTop <= top) current = s;
				else break;
			}
			setActive(current.name);
		};
		list.addEventListener("scroll", onScroll, { passive: true });

		const SAVED_KEY = "__saved__";

		// Short trailing sections can't scroll to the top when their rail icon is clicked;
		// this spacer adds the missing room.
		const spacer = this.el("div", { style: "flex:none;height:0;pointer-events:none;" });
		/** Applies spacing to the list and returns the grid metrics for the current width. */
		const fitDensity = () => {
			const columnsSetting = tab === TAB_EMOJIS ? this.settings.emojiColumns : this.settings.stickerColumns;
			const layout = gridLayout(Math.max(0, list.clientWidth - 8), columnsSetting, tab === TAB_EMOJIS ? 48 : 96);
			list.style.setProperty("--sv-gap", `${layout.gap}px`);
			list.style.setProperty("--sv-pad", `${layout.pad}px`);
			return layout;
		};
		let paintedCols = 0;
		const fitSpacer = () => {
			spacer.style.height = "0px";
			const last = sections[sections.length - 1];
			if (!last) return;
			spacer.style.height = `${Math.max(0, list.clientHeight - last.section.offsetHeight - 8)}px`;
		};

		/** Small star (golden fill when the sticker is saved). */
		const buildStar = (saved) => {
			const { SVG_NS, STAR_PATH } = FavoriteStar;
			const svg = document.createElementNS(SVG_NS, "svg");
			svg.setAttribute("viewBox", "0 0 24 24");
			svg.setAttribute("width", "14");
			svg.setAttribute("height", "14");
			const path = document.createElementNS(SVG_NS, "path");
			path.setAttribute("d", STAR_PATH);
			path.setAttribute("stroke-width", "2");
			path.setAttribute("stroke-linejoin", "round");
			path.setAttribute("fill", saved ? "var(--text-feedback-warning)" : "none");
			path.setAttribute("stroke", saved ? "var(--text-feedback-warning)" : "#ffffff");
			svg.append(path);
			return svg;
		};

		// ─── Painting ───
		const paint = (keepScroll = false) => {
			const previousScroll = list.scrollTop;
			rail.replaceChildren();
			list.replaceChildren();
			sections = [];
			activeName = null;

			const editing = editMode && tab !== TAB_GIFS;
			const query = editing ? "" : search.value.trim().toLowerCase();
			const matches = (item) =>
				!query ||
				(item.name || "").toLowerCase().includes(query) ||
				(!item.name && item.url.toLowerCase().includes(query));

			const isGif = tab === TAB_GIFS;
			const savedStore = tab === TAB_EMOJIS ? this.emojiStore : this.store;
			this.gifObserver?.disconnect();
			this.gifObserver = isGif ? this.createVideoObserver(list) : null;
			this.renderer?.disconnect();
			// While editing, cells stay mounted so a drag is never cut short.
			this.renderer = new ChunkRenderer({ root: list, mode: this.settings.renderMode, keepMounted: editing });
			const layout = isGif ? null : fitDensity();
			paintedCols = layout?.cols ?? 0;

			let groups;
			let serverGroups = [];
			let allGroups = [];
			if (isGif) {
				const rawQuery = search.value.trim();
				groups = this.gifGroups(rawQuery);
				if (!this.gifs.peek(rawQuery)) {
					this.gifs.fetch(rawQuery).then(() => {
						// Only if the panel is still open and the search is unchanged.
						if (list.isConnected && tab === TAB_GIFS && search.value.trim() === rawQuery) paint(true);
					});
				}
			} else {
				allGroups = tab === TAB_EMOJIS ? this.emojiGroups() : this.guildGroups();
				serverGroups = allGroups
					.map((group) => ({ key: group.name, name: group.name, title: groupTitle(group.name), icon: group.icon, saved: false, visible: this.orderPackItems(tab === TAB_EMOJIS ? "emoji" : "sticker", group.name, group.stickers).filter(matches) }))
					.filter((group) => group.visible.length > 0);

				// The current channel's server goes first among servers.
				const currentName = this.currentGuildName();
				for (const g of serverGroups) g.current = !!currentName && g.name === currentName;
				// Your packs: hidden ones are left out; manually ordered ones go first in that order;
				// the rest, with the current server first.
				const packPrefs = this.settings.packs[tab === TAB_EMOJIS ? "emoji" : "sticker"];
				const packHidden = new Set(packPrefs.hidden);
				const packRank = new Map(packPrefs.order.map((n, i) => [n, i]));
				serverGroups = serverGroups.filter((g) => editing || !packHidden.has(g.name));
				for (const g of serverGroups) g.hidden = packHidden.has(g.name);
				serverGroups.sort((a, b) => {
					const ra = packRank.has(a.name);
					const rb = packRank.has(b.name);
					if (ra && rb) return packRank.get(a.name) - packRank.get(b.name);
					if (ra !== rb) return ra ? -1 : 1;
					return Number(b.current) - Number(a.current);
				});

				// Section order: Recent · Favorites · Discord favorites · Most used · servers (current first).
				// "Most used" skips anything already shown above.
				const kind = tab === TAB_EMOJIS ? "emoji" : "sticker";
				const known = new Map(allGroups.flatMap((g) => g.stickers).map((item) => [item.id, item]));
				const toItems = (entries) =>
					entries
						.map((e) => known.get(e.id) ?? (e.url ? { id: e.id, name: e.name || "", url: e.url } : null))
						.filter(Boolean)
						.filter(matches);
				const unique = (items) => {
					const seen = new Set();
					return items.filter((item) => item && !seen.has(item.id) && seen.add(item.id));
				};

				const recent = toItems(this.usage.recent(kind, { limit: TOP_LIMIT }));
				// Own favorites (plugin ★) and Discord favorites, in separate sections without repeats.
				const mine = savedStore.list().filter(matches);
				const mineIds = new Set(mine.map((item) => item.id));
				const discordAll = this.discordFavorites(kind).map((id) => known.get(id) ?? this.favoriteItem(kind, id)).filter(Boolean);
				const fromDiscord = unique(discordAll.filter(matches)).filter((item) => !mineIds.has(item.id));
				const favorites = [...mine, ...fromDiscord];
				const shown = new Set([...recent, ...favorites].map((item) => item.id));
				const top = toItems(this.usage.top(kind, { limit: TOP_LIMIT })).filter((item) => !shown.has(item.id));

				groups = [];
				if (!editing) {
					if (recent.length > 0) groups.push({ key: "__recent__", name: t("recent"), glyph: "clock", visible: recent });
					// Favorites: always visible without a search (paste a URL here or import from Discord).
					if (!query || mine.length > 0) groups.push({ key: SAVED_KEY, name: t("favorites"), saved: true, visible: mine });
					if (fromDiscord.length > 0 || (!query && discordAll.length === 0)) {
						groups.push({ key: "__dfav__", name: t("discordFavorites"), glyph: "heart", discordFav: true, discordEmpty: discordAll.length === 0, visible: fromDiscord });
					}
					if (top.length > 0) groups.push({ key: "__top__", name: t("mostUsed"), glyph: "trend", visible: top });
				}
				if (query && this.settings.searchGrouped && !editing) {
					// Grouped search: a single list with everything found, without duplicates.
					groups = [{ key: "__results__", name: t("results"), glyph: "search", merged: true, visible: unique(serverGroups.flatMap((g) => g.visible)) }];
				} else {
					groups.push(...serverGroups);
				}
			}

			const listFragment = document.createDocumentFragment();
			const railFragment = document.createDocumentFragment();

			// ── Editing inside the panel: move/hide packs and reorder their content ──
			const packPrefsEdit = this.settings.packs[tab === TAB_EMOJIS ? "emoji" : "sticker"];
			const editNames = serverGroups.map((g) => g.name);
			let dragPack = null;
			let dragItem = null;
			const movePack = (name, to) => {
				const names = [...editNames];
				const from = names.indexOf(name);
				if (from < 0 || to < 0 || to >= names.length || to === from) return;
				names.splice(from, 1);
				names.splice(to, 0, name);
				packPrefsEdit.order = names;
				this.saveSettings();
				paint(true);
			};
			const togglePack = (name) => {
				const hiddenNow = new Set(packPrefsEdit.hidden);
				if (hiddenNow.has(name)) hiddenNow.delete(name);
				else hiddenNow.add(name);
				packPrefsEdit.hidden = [...hiddenNow];
				packPrefsEdit.order = [...editNames]; // freeze the current order so nothing jumps
				this.saveSettings();
				paint(true);
			};

			for (const group of groups) {
				// Rail button (32px): star for Saved, initials for the rest
				const initials = group.saved ? "★" : StickerViewer.initials(group.title ?? group.name);
				// The Saved star's color doubles as the embed-permission indicator.
				const savedColor = group.saved ? this.embedNoticeColor() : null;
				const button = this.el("div", {
					textContent: group.icon || group.glyph ? "" : initials,
					title: group.title ?? group.name,
					style:
						"width:32px;height:32px;flex:none;display:flex;align-items:center;justify-content:center;" +
						"cursor:pointer;font-size:" + (group.saved ? "16" : "12") + "px;" +
					(savedColor ? "color:" + savedColor + ";" : "") +
						"font-weight:var(--font-weight-semibold);user-select:none;" +
						"background:var(--bg-surface-raised);color:var(--interactive-text-default);" +
						"border-radius:50%;transition:border-radius .15s;overflow:hidden;",
				});
				if (group.glyph) button.append(glyphIcon(group.glyph, 16));
				if (group.current) {
					button.style.boxShadow = "0 0 0 2px var(--text-feedback-positive)";
					button.title = `${group.title ?? group.name} (${t("currentServer")})`;
				}
				if (group.icon) {
					const icon = this.el("img", {
						src: group.icon,
						alt: initials,
						draggable: false,
						style: "width:100%;height:100%;object-fit:cover;pointer-events:none;",
					});
					// If the image fails to load, fall back to the initials.
					icon.addEventListener("error", () => button.replaceChildren(document.createTextNode(initials)));
					button.append(icon);
				}

				// Section: sticky header + (form) + grid
				const section = this.el("div", {});
				if (tab === TAB_EMOJIS && this.settings.renderMode === "all") {
					// With thousands of emojis, the browser only lays out the visible sections.
					section.style.cssText = "content-visibility:auto;contain-intrinsic-size:auto 400px;";
				}
				const headerStyle =
					"position:sticky;top:0;z-index:2;height:32px;box-sizing:border-box;display:flex;" +
					"align-items:center;padding:0 4px;font-size:12px;font-weight:var(--font-weight-bold);" +
					"text-transform:uppercase;letter-spacing:.02em;color:var(--text-muted);" +
					"background:var(--background-surface-high);white-space:nowrap;overflow:hidden;" +
					"text-overflow:ellipsis;";
				const headerText = `${group.title ?? group.name}${group.current ? ` · ${t("currentServer")}` : ""} — ${group.visible.length}`;
				if (editing && !group.saved && !group.glyph) {
					const header = this.el("div", { draggable: true, style: headerStyle + "gap:6px;cursor:grab;" + (group.hidden ? "opacity:.55;" : "") });
					header.append(this.el("span", { textContent: headerText, style: "flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;" }));
					const idx = editNames.indexOf(group.name);
					const tool = (text, title, onClick, disabled = false) => {
						const b = this.el("button", {
							type: "button",
							textContent: text,
							title,
							style:
								"flex:none;min-width:24px;height:24px;padding:0 6px;border:none;border-radius:var(--radius-xs);font-size:12px;" +
								"background:var(--bg-surface-raised);color:var(--interactive-text-default);text-transform:none;" +
								(disabled ? "opacity:.3;cursor:default;" : "cursor:pointer;"),
						});
						if (!disabled) b.addEventListener("click", onClick);
						return b;
					};
					header.append(
						tool("⤒", t("toTop"), () => movePack(group.name, 0), idx === 0),
						tool("↑", t("moveUp"), () => movePack(group.name, idx - 1), idx === 0),
						tool("↓", t("moveDown"), () => movePack(group.name, idx + 1), idx === editNames.length - 1),
						tool(t(group.hidden ? "show" : "hide"), t(group.hidden ? "showInPanel" : "hideFromPanel"), () => togglePack(group.name))
					);
					header.addEventListener("dragstart", (e) => {
						dragPack = group.name;
						e.dataTransfer.effectAllowed = "move";
						e.dataTransfer.setData("text/plain", group.name);
					});
					header.addEventListener("dragover", (e) => {
						if (!dragPack || dragPack === group.name) return;
						e.preventDefault();
						header.style.boxShadow = "inset 0 2px 0 #5865f2";
					});
					header.addEventListener("dragleave", () => (header.style.boxShadow = ""));
					header.addEventListener("drop", (e) => {
						e.preventDefault();
						header.style.boxShadow = "";
						if (dragPack && dragPack !== group.name) movePack(dragPack, editNames.indexOf(group.name));
						dragPack = null;
					});
					header.addEventListener("dragend", () => (dragPack = null));
					section.append(header);
				} else {
					section.append(this.el("div", { textContent: headerText, style: headerStyle }));
				}

				if (group.saved && !query && tab !== TAB_EMOJIS) section.append(this.buildUrlForm(() => paint(true)));

				if (group.saved && group.visible.length === 0) {
					section.append(
						this.el("div", {
							textContent: t("emptyFavorites", { type: tab === TAB_EMOJIS ? "emoji" : "sticker" }),
							style: "padding:8px 4px 16px;font-size:13px;color:var(--text-muted);",
						})
					);
				}

				// GIFs use one grid (their videos already load on demand); the rest is a stack of chunks.
				const grid = this.el("div", {
					style: isGif
						? "display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:var(--sv-gap,6px);padding-bottom:8px;"
						: "display:flex;flex-direction:column;gap:var(--sv-gap,6px);padding-bottom:8px;",
				});

				if (!isGif && editing) {
					grid.svCells = new WeakMap();
					const cellOf = (e) => e.target?.closest?.("[data-sv-cell]");
					const reorder = (id, toId) => {
						const ids = group.visible.map((item) => item.id);
						const from = ids.indexOf(id);
						const to = toId === null ? 0 : ids.indexOf(toId);
						if (from < 0 || to < 0 || from === to) return;
						ids.splice(from, 1);
						ids.splice(to, 0, id);
						packPrefsEdit.items[group.name] = ids;
						this.saveSettings();
						paint(true);
					};
					grid.addEventListener("dragstart", (e) => {
						const cell = cellOf(e);
						const item = cell && grid.svCells.get(cell);
						if (!item) return;
						dragItem = { pack: group.name, id: item.id };
						e.dataTransfer.effectAllowed = "move";
						e.dataTransfer.setData("text/plain", item.id);
					});
					grid.addEventListener("dragover", (e) => {
						const cell = cellOf(e);
						if (!dragItem || dragItem.pack !== group.name || !cell) return;
						e.preventDefault();
						for (const c of grid.querySelectorAll("[data-sv-drop]")) {
							c.removeAttribute("data-sv-drop");
							c.style.boxShadow = "";
						}
						cell.setAttribute("data-sv-drop", "1");
						cell.style.boxShadow = "inset 3px 0 0 #5865f2";
					});
					grid.addEventListener("drop", (e) => {
						const cell = cellOf(e);
						e.preventDefault();
						const target = cell && grid.svCells.get(cell);
						if (dragItem && dragItem.pack === group.name && target) reorder(dragItem.id, target.id);
						dragItem = null;
					});
					grid.addEventListener("dragend", () => (dragItem = null));
					grid.addEventListener("dblclick", (e) => {
						const cell = cellOf(e);
						const item = cell && grid.svCells.get(cell);
						if (item) reorder(item.id, null);
					});
				} else if (!isGif) {
					const cellItems = (grid.svCells = new WeakMap());
					const cellOf = (e) => e.target?.closest?.("[data-sv-cell]");
					const starOf = (cell) => {
						if (cell.svStar) return cell.svStar;
						const item = cellItems.get(cell);
						const star = this.el("button", {
							type: "button",
							style:
								"position:absolute;top:2px;right:2px;width:22px;height:22px;padding:0;border:none;" +
								"border-radius:50%;cursor:pointer;display:none;align-items:center;justify-content:center;" +
								"background:rgba(0,0,0,.65);",
						});
						star.dataset.svStar = "1";
						star.title = savedStore.has(item.id) ? t("removeFavorite") : t("addFavorite");
						star.append(buildStar(savedStore.has(item.id)));
						cell.append(star);
						return (cell.svStar = star);
					};
					grid.addEventListener("mouseover", (e) => {
						const cell = cellOf(e);
						if (!cell || !cellItems.has(cell) || cell.contains(e.relatedTarget)) return;
						cell.style.background = "var(--background-mod-subtle)";
						starOf(cell).style.display = "flex";
						showInspector(cellItems.get(cell), group.merged ? cellItems.get(cell).guild ?? group.name : group.name);
					});
					grid.addEventListener("mouseout", (e) => {
						const cell = cellOf(e);
						if (!cell || !cellItems.has(cell) || cell.contains(e.relatedTarget)) return;
						cell.style.background = "";
						if (cell.svStar) cell.svStar.style.display = "none";
						showInspector(null);
					});
					for (const type of ["mousedown", "mouseup"]) {
						grid.addEventListener(type, (e) => {
							if (e.target?.closest?.("[data-sv-star]")) e.stopPropagation();
						});
					}
					// Click = send · Shift+click = only insert in the box · ★ = save
					grid.addEventListener("click", (e) => {
						const cell = cellOf(e);
						const item = cell && cellItems.get(cell);
						if (!item) return;
						if (e.target.closest("[data-sv-star]")) {
							e.preventDefault();
							e.stopPropagation();
							this.toggleSticker(item);
							paint(true);
							return;
						}
						this.closeGuildBrowser();
						this.useSticker(item, !e.shiftKey);
					});
					if (group.name === MISC_GROUP) {
						grid.addEventListener("contextmenu", (e) => {
							const cell = cellOf(e);
							const item = cell && cellItems.get(cell);
							if (!item) return;
							e.preventDefault();
							this.openMoveMenu(e, item, allGroups, () => {
								this.invalidateGroups();
								paint(true);
							});
						});
					}
				}

				if (isGif && group.note) {
					section.append(this.el("div", { textContent: group.note, style: "padding:8px 4px 16px;font-size:13px;color:var(--text-muted);" }));
				}

				if (group.discordFav && group.discordEmpty && !isGif && !query) {
					const importKind = tab === TAB_EMOJIS ? "emoji" : "sticker";
					const importButton = this.el("button", {
						type: "button",
						textContent: t("importFromDiscord"),
						style: "margin:0 4px 8px;padding:6px 12px;border:none;border-radius:var(--radius-xs);cursor:pointer;" +
							"font-size:13px;background:#5865f2;color:#fff;",
					});
					importButton.addEventListener("click", async () => {
						const returnTab = tab;
						this.closeGuildBrowser();
						const problem = await this.importFavorites(importKind);
						if (problem) BdApi.UI.showToast(problem, { type: "error", timeout: 8000 });
						this.showGuildBrowser(returnTab);
					});
					section.append(importButton);
				}

				const items = group.hidden && editing ? [] : group.visible;
				const buildCell = (item) => {
					const cell = this.el("div", {
						draggable: editing,
						style:
							"position:relative;aspect-ratio:1;box-sizing:border-box;padding:var(--sv-pad,4px);cursor:" + (editing ? "grab" : "pointer") + ";" +
							"display:flex;align-items:center;justify-content:center;border-radius:var(--radius-xs);",
					});
					const img = this.el("img", {
						src: item.url,
						loading: this.settings.renderMode === "all" ? "eager" : "lazy",
						decoding: "async",
						alt: item.name,
						draggable: false,
						style: "width:100%;height:100%;object-fit:contain;",
					});
					cell.dataset.svCell = "1";
					cell.append(img);
					grid.svCells.set(cell, item); // events are handled on the grid (delegation)
					return cell;
				};
				if (isGif) {
					grid.append(...items.map((item) => this.buildGifCell(item, (active) => showInspector(active, group.name))));
				} else {
					const { cols, gap, size } = layout;
					this.renderer.add(grid, {
						items,
						perChunk: cols * 4, // whole rows only
						render: buildCell,
						heightOf: (count) => Math.ceil(count / cols) * (size + gap) - gap,
						style: `display:grid;flex:none;grid-template-columns:repeat(${cols},minmax(0,1fr));gap:var(--sv-gap,6px);`,
					});
				}
				section.append(grid);

				button.addEventListener("click", () => {
					list.scrollTo({ top: Math.min(section.offsetTop, list.scrollHeight - list.clientHeight), behavior: "smooth" });
					setActive(group.key);
				});

				sections.push({ name: group.key, section, button });
				if (!group.glyph && railFragment.childElementCount > 0) {
					railFragment.append(
						this.el("div", { style: "flex:none;width:32px;height:1px;background:var(--border-subtle, #3f4147);" })
					);
				}
				railFragment.append(button);
				listFragment.append(section);
			}

			if (!isGif && serverGroups.length === 0) {
				listFragment.append(
					this.el("div", {
						textContent: query
							? t("noMoreStickers")
							: t("noCopiedStickers"),
						style:
							"padding:24px;text-align:center;font-size:13px;line-height:1.5;color:var(--text-muted);",
					})
				);
			}

			rail.append(railFragment);
			list.append(listFragment, spacer);
			fitSpacer();
			list.scrollTop = keepScroll ? previousScroll : 0;
			this.renderer.prime();
			onScroll();
		};

		// ─── Event wiring ───
		let debounce = null;
		search.addEventListener("input", () => {
			clearTimeout(debounce);
			// For GIFs each search is a request: wait until you stop typing.
			debounce = setTimeout(paint, tab === TAB_GIFS ? 350 : 120);
		});

		paint();
		const favoritesKey = () => (tab === TAB_GIFS ? "" : this.discordFavorites(tab === TAB_EMOJIS ? "emoji" : "sticker").join());
		const before = favoritesKey();
		this.loadDiscordFavorites().then(() => {
			// GIF favorites load here too; the other tabs repaint only if something changed.
			if (list.isConnected && (tab === TAB_GIFS || favoritesKey() !== before)) paint(true);
		});
		if (typeof ResizeObserver === "function") new ResizeObserver(() => {
			if (!list.isConnected) return; // closing the panel also reports a resize
			if (tab !== TAB_GIFS && fitDensity().cols !== paintedCols) return paint(true);
			fitSpacer();
		}).observe(list);
		search.focus();
		window.addEventListener("resize", this.onGuildBrowserResize);
		this.placeGuildBrowser();
	}

	// ───────── GIF tab ─────────

	/** The GIF tab sections, shaped like the sticker ones. */
	gifGroups(query) {
		const needle = query.toLowerCase();
		const matches = (item) => !needle || item.url.toLowerCase().includes(needle) || item.name.toLowerCase().includes(needle);
		const toItems = (entries) =>
			entries.map((e) => GifService.toItem(e.id, e)).filter(Boolean).filter(matches);

		const guildId = this.currentGuildId();
		const guildName = this.currentGuildName();
		const here = guildId && guildName ? { guildId: String(guildId), name: guildName } : null;
		const top = { limit: TOP_LIMIT };
		const remote = this.gifs.peek(query);

		const sections = [
			["__recent__", t("recentGlobal"), "clock", toItems(this.usage.recent("gif", top))],
			here && ["__recent_here__", t("recentIn", { server: here.name }), "history", toItems(this.usage.recent("gif", { ...top, guildId: here.guildId }))],
			["__fav__", t("favorites"), "heart", this.gifs.favorites().filter(matches)],
			["__top__", t("mostUsedGlobal"), "globe", toItems(this.usage.top("gif", top))],
			here && ["__here__", t("mostUsedIn", { server: here.name }), "pin", toItems(this.usage.top("gif", { ...top, guildId: here.guildId }))],
		]
			.filter(Boolean)
			.map(([key, name, glyph, visible]) => ({ key, name, glyph, visible }))
			.filter((g) => g.visible.length > 0);

		const note = !remote
			? t("loading")
			: remote.failed
				? t("gifSearchFailed")
				: remote.items.length === 0 ? t("noResults") : "";
		sections.push({
			key: "__remote__",
			name: t(query ? "results" : "trending"),
			glyph: query ? "search" : "trend",
			visible: remote?.items ?? [],
			note,
		});
		return sections;
	}

	/** Only visible videos load and play: dozens at once would freeze the app. */
	createVideoObserver(root) {
		if (typeof IntersectionObserver !== "function") return null;
		return new IntersectionObserver(
			(entries) => {
				for (const { target, isIntersecting } of entries) {
					if (isIntersecting) {
						if (!target.getAttribute("src")) target.src = target.dataset.src;
						target.play()?.catch(() => {});
					} else {
						target.pause();
					}
				}
			},
			{ root, rootMargin: "100px" }
		);
	}

	/** GIF cell. Click = send · Shift+click = insert. */
	buildGifCell(item, inspect) {
		const cell = this.el("div", {
			title: item.name,
			style: "position:relative;aspect-ratio:4/3;overflow:hidden;cursor:pointer;border-radius:var(--radius-xs);" +
				"background:var(--bg-surface-raised);",
		});
		const style = "width:100%;height:100%;object-fit:cover;display:block;";
		let media;
		if (item.format === 2) {
			media = this.el("video", { muted: true, loop: true, playsInline: true, preload: "none", style });
			media.dataset.src = item.src;
			if (item.thumb) media.poster = item.thumb;
			if (this.gifObserver) this.gifObserver.observe(media);
			else Object.assign(media, { src: item.src, autoplay: true });
		} else {
			media = this.el("img", { src: item.src, loading: "lazy", alt: item.name, draggable: false, style });
		}
		cell.addEventListener("mouseenter", () => inspect(item));
		cell.addEventListener("mouseleave", () => inspect(null));
		cell.addEventListener("click", (e) => {
			this.closeGuildBrowser();
			this.useSticker(item, !e.shiftKey);
		});
		cell.append(media);
		return cell;
	}

	// ───────── Panel helpers ─────────

	/** Server initials for its rail button (max. 2 characters). */
	static initials(name) {
		const words = String(name ?? "").trim().split(/\s+/).filter(Boolean);
		if (words.length === 0) return "?";
		const letters = words.length === 1 ? [...words[0]].slice(0, 2) : words.slice(0, 2).map((w) => [...w][0]);
		return letters.join("").toUpperCase();
	}

	/**
	 * Places the replica like Discord's real picker: 970px wide,
	 * right above the chat box and aligned to its right edge.
	 */
	placeGuildBrowser() {
		const panel = this.guildBrowserPanel;
		if (!panel) return;

		const chatArea =
			document.getElementById(this.buttonId)?.closest('[class*="channelTextArea"]') ??
			document.querySelector('[class*="channelTextArea"]');

		if (!chatArea) {
			// No chat box: centered.
			panel.style.left = "50%";
			panel.style.top = "50%";
			panel.style.transform = "translate(-50%, -50%)";
			return;
		}

		const rect = chatArea.getBoundingClientRect();
		panel.style.transform = "";
		panel.style.top = "auto";
		panel.style.left = "auto";
		panel.style.right = `${Math.max(8, window.innerWidth - rect.right)}px`;
		panel.style.bottom = `${Math.max(8, window.innerHeight - rect.top + 8)}px`;
		// Keep it from going off the top on short windows.
		const size = this.settings.panelSize;
		panel.style.height = `${Math.min(size?.h ?? 490, Math.max(240, rect.top - 24))}px`;
		if (size?.w) panel.style.width = `${Math.max(420, Math.min(size.w, window.innerWidth - 16))}px`;
		else panel.style.width = "970px";
		panel.dispatchEvent(new CustomEvent("sv-resized"));
	}

	/** Keeps the position when the window is resized. */
	onGuildBrowserResize = () => this.placeGuildBrowser();

	closeGuildBrowser() {
		window.removeEventListener("resize", this.onGuildBrowserResize);
		this.gifObserver?.disconnect();
		this.gifObserver = null;
		this.renderer?.disconnect();
		this.renderer = null;
		document.getElementById(this.guildBrowserId)?.remove();
		document.removeEventListener("keydown", this.onBrowserKeyDown);
		this.guildBrowserPanel = null;
	}

	onBrowserKeyDown = (e) => {
		if (e.key === "Escape") this.closeGuildBrowser();
	};

	// ───────── Entry points ─────────

	/** Entry point for the toolbar's "Stickers" button. */
	showStickerModal() {
		this.showGuildBrowser();
	}

	/** "Paste a URL" row inside the Favorites section. */
	buildUrlForm(onAdded) {
		const form = this.el("div", { style: "display:flex;gap:8px;padding:4px 4px 8px;" });
		const input = this.el("input", {
			type: "text",
			placeholder: t("addByUrl"),
			spellcheck: false,
			style:
				"flex:1;min-width:0;height:var(--control-input-height-sm);box-sizing:border-box;padding:0 10px;" +
				"border-radius:var(--radius-xs);border:1px solid var(--input-border-default);" +
				"background:var(--input-background-default);color:var(--input-text-default);" +
				"outline:none;font-size:13px;font-family:inherit;",
		});
		const addBtn = this.el("button", {
			type: "button",
			textContent: t("add"),
			style:
				"flex:none;height:var(--control-input-height-sm);padding:0 12px;border:none;" +
				"border-radius:var(--radius-xs);cursor:pointer;font-size:13px;font-family:inherit;" +
				"background:var(--control-primary-background-default);color:var(--control-primary-text-default);",
		});
		const submit = () => {
			const url = input.value.trim();
			if (!StickerStore.isValidUrl(url)) return BdApi.UI.showToast(t("invalidUrl"), { type: "error" });
			if (!this.store.add({ id: url, name: "", url })) return BdApi.UI.showToast(t("alreadyExists"), { type: "warning" });
			input.value = "";
			onAdded();
		};
		addBtn.addEventListener("click", submit);
		input.addEventListener("keydown", (e) => {
			if (e.key !== "Escape") e.stopPropagation();
			if (e.key === "Enter") submit();
		});
		form.append(input, addBtn);
		return form;
	}

	closeModal() {
		this.closeGuildBrowser();
	}

	// ───────── Using an item (send or insert) ─────────

	/**
	 * Sends the item to the channel or only inserts it into the chat box, falling back to
	 * copying the URL to the clipboard if both fail.
	 * @param {{id: string, name: string, url: string}} item
	 * @param {boolean} sendNow false = only insert it into the editor
	 */
	async useSticker(item, sendNow = true) {
		this.closeModal();
		if (item.kind === "gif") this.gifs.remember(item); // remember it first so the message handler can recognize the sent link

		if (sendNow) {
			const outcome = await this.sender.send(item);
			if (outcome === "cancelled") return;
			if (outcome === "sent") {
				if (!this.fluxActive) {
					const kind = item.kind === "gif" ? "gif" : StickerViewer.isEmoji(item) ? "emoji" : "sticker";
					this.usage.record(kind, item, this.currentGuildId());
				}
				return;
			}
		} else {
			// Wait one frame so the editor regains focus after closing the modal
			await new Promise((resolve) => requestAnimationFrame(resolve));
			if (this.inserter.insert(this.sender.payload(item))) {
				BdApi.UI.showToast(t("inserted"), { type: "success" });
				return;
			}
		}

		try {
			await navigator.clipboard.writeText(item.url);
			BdApi.UI.showToast(t("sendFailedCopied"), { type: "warning" });
		} catch {
			BdApi.UI.showToast(t("sendFailed"), { type: "error" });
		}
	}

	// ───────── BetterDiscord settings panel ─────────

	/** BetterDiscord panel: same form as the gear. */
	getSettingsPanel() {
		const panel = this.el("div", { style: "color:var(--text-default);" });
		panel.append(this.buildSettingsForm());
		try {
			const total = this.store.list().length + this.emojiStore.list().length;
			const servers = this.guildGroups().length + this.emojiGroups().length;
			panel.append(
				this.el("div", {
					textContent: t("counts", { total, servers }),
					style: "margin-top:16px;font-size:12px;color:var(--text-muted);",
				})
			);
		} catch (error) {
			console.error("[StickerViewer] Couldn't count copied items:", error);
		}
		return panel;
	}

	// ───────── Utility ─────────

	el(tag, props = {}) {
		return Object.assign(document.createElement(tag), props);
	}
};
