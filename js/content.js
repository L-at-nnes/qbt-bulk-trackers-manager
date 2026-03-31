
(function () {
	'use strict';

	const CONFIG_NODE_ID = 'qbt_tracker_editor';
	const MENU_ENTRY_ID = 'qbt-trackers-toolbox-link';
	const WINDOW_ID = 'qbtTrackersToolboxPage';

	function isQbitWebUi() {
		return Array.from(document.querySelectorAll('head > meta')).some(
			meta => (meta.content || '').trim() === 'qBittorrent WebUI'
		);
	}

	function getConfig() {
		const node = document.getElementById(CONFIG_NODE_ID);
		if (!node) {
			throw new Error('Missing extension configuration node');
		}
		return JSON.parse(node.getAttribute('data-config') || '{}');
	}

	function getToolsMenu() {
		return (
			document.querySelector('#desktopNavbar > ul > li:nth-child(4) > ul') ||
			document.querySelector('#desktopNavbar ul.navbarItems li:nth-child(4) ul') ||
			document.querySelector('#desktopNavbar ul li ul')
		);
	}

	function openToolboxWindow(iconUrl, pageUrl) {
		new MochaUI.Window({
			id: WINDOW_ID,
			title: 'Trackers Toolbox',
			icon: iconUrl,
			loadMethod: 'xhr',
			contentURL: pageUrl,
			maximizable: true,
			closable: true,
			paddingVertical: 0,
			paddingHorizontal: 0,
			width: loadWindowWidth(WINDOW_ID, 1120),
			height: loadWindowHeight(WINDOW_ID, 760),
			onResize: () => saveWindowSize(WINDOW_ID),
		});
	}

	function injectMenuEntry() {
		if (document.getElementById(MENU_ENTRY_ID)) {
			return;
		}

		const toolsMenu = getToolsMenu();
		if (!toolsMenu) {
			return;
		}

		const config = getConfig();
		const iconUrl = `${config.url}images/icon.png`;
		const pageUrl = `${config.url}pages/tracker.html`;

		const entry = document.createElement('li');
		const link = document.createElement('a');
		link.id = MENU_ENTRY_ID;
		link.href = '#';
		link.addEventListener('click', event => {
			event.preventDefault();
			event.stopPropagation();
			openToolboxWindow(iconUrl, pageUrl);
		});

		const icon = document.createElement('img');
		icon.classList.add('MyMenuIcon');
		icon.src = iconUrl;
		icon.width = 16;
		icon.height = 16;
		icon.alt = '';

		link.appendChild(icon);
		link.appendChild(document.createTextNode('Trackers Toolbox'));
		entry.appendChild(link);
		toolsMenu.appendChild(entry);

		console.info('qbt-bulk-trackers-manager: toolbox menu injected');
	}

	function bootstrap() {
		if (!isQbitWebUi()) {
			return;
		}

		injectMenuEntry();

		const observer = new MutationObserver(() => {
			injectMenuEntry();
		});

		observer.observe(document.body, { childList: true, subtree: true });
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', bootstrap);
	} else {
		bootstrap();
	}
})();
