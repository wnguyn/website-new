const trackElement = document.querySelector("[data-last-played] .last-played-track");

function renderTrack(track) {
	if (!track) {
		trackElement.textContent = "no tracks played yet";
		return;
	}

	const cover = document.createElement("span");
	cover.className = "last-played-cover-link";
	if (track.artwork) {
		const image = document.createElement("img");
		image.className = "last-played-cover";
		image.alt = "";
		image.loading = "lazy";
		image.addEventListener("error", () => image.remove(), { once: true });
		image.src = track.artwork;
		cover.append(image);
	}

	const info = document.createElement("span");
	info.className = "last-played-info";
	const title = document.createElement("span");
	title.className = "last-played-title";
	title.textContent = track.title || "unknown track";
	const metadata = document.createElement("span");
	metadata.className = "last-played-meta";
	metadata.textContent = [track.artist || "unknown artist", track.album].filter(Boolean).join(" · ");
	info.append(title, metadata);
	trackElement.replaceChildren(cover, info);
}

async function refreshTrack() {
	try {
		const response = await fetch("/api/last-played");
		if (!response.ok) throw new Error("Music unavailable");
		renderTrack(await response.json());
	} catch {
		trackElement.textContent = "unavailable";
	} finally {
		setTimeout(refreshTrack, 60_000);
	}
}

if (trackElement) refreshTrack();
