import { env } from '$env/dynamic/private';

export const prerender = false;

/**
 * @param {unknown} value
 * @returns {string}
 */
function readLocation(value) {
	return typeof value === 'string' ? value.trim() : '';
}

/** @type {import('./$types').PageServerLoad} */
export async function load({ platform }) {
	return {
		location: readLocation(platform?.env?.LOCATION) || readLocation(env.LOCATION)
	};
}
