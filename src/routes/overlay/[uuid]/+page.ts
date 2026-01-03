import { is_valid_placement } from '$lib';
import { error } from '@sveltejs/kit';

export async function load({ params, url }) {
    const uuid = params.uuid;
    const placement = url.searchParams.get("placement") ?? "top_right";
    if (!is_valid_placement(placement)) throw error(400, "Invalid placement");

    if (!uuid) throw error(400, "No uuid given");

    return {
        uuid,
        placement
    }
}