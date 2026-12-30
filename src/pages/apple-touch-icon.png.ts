import type { APIRoute } from "astro";
import { pngResponse, renderSvg } from "../lib/render-svg";

export const GET: APIRoute = async () =>
	pngResponse(
		await renderSvg({
			svgPath: "public/favicon.svg",
			width: 180,
			height: 180,
			background: "#15191e",
		}),
	);
