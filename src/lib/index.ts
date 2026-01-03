/**
 * Gets a shadow color based off the text's color.  
 * Based on how Minecraft itself calculates text shadow color.  
 */
export function get_text_shadow(color: string): string {
    function hex_to_rgb(hex: string): number[] {
        var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? [
            parseInt(result[1], 16),
            parseInt(result[2], 16),
            parseInt(result[3], 16)
        ] : [0, 0, 0];
    }

    let [r, g, b] = hex_to_rgb(color);

    let [r_shadow, g_shadow, b_shadow] = [Math.max(r / 4, 0), Math.max(g / 4, 0), Math.max(b / 4, 0)];

    return `filter: drop-shadow(0.2rem 0.2rem 0px rgb(${r_shadow}, ${g_shadow}, ${b_shadow}));`
}

/**
 * Gets the rank someone is in based on their Elo.  
 */
export function get_rank_from_elo(elo?: number): number {
    if (elo === null || elo === undefined) return -1;

    // https://wiki.mcsrranked.com/gameplay/elo_and_ranks
    if (elo >= 2000) return 5; // Netherite 2000+
    if (elo >= 1500) return 4; // Diamond 1500-1999
    if (elo >= 1200) return 3; // Emerald 1200-1499
    if (elo >= 900) return 2;  // Gold 900-1099
    if (elo >= 600) return 1;  // Iron 600-899
    if (elo >= 0) return 0;    // Coal 0-599
    return -1; // if somehow negative
}

/**
 * All the data displayed in the overlay.  
 */
export type OverlayData = {
    elo_rank: number,
    elo: number,
    elo_gain: number,
    elo_lost: number,
    rank: number;
    wins: number,
    losts: number,
};

/**
 * All different placements that the overlay can be placed at.  
 */
export const Placements: { [key: string]: string } = {
    top_left: "align-self: flex-start; border-bottom-right-radius: var(--radius-md);",
    top: "align-self: center; border-bottom-right-radius: var(--radius-md); border-bottom-left-radius: var(--radius-md);",
    top_right: "align-self: flex-end; border-bottom-left-radius: var(--radius-md);",
    left: "align-self: flex-start; margin-block: auto; border-top-right-radius: var(--radius-md); border-bottom-right-radius: var(--radius-md);",
    right: "align-self: flex-end; margin-block: auto; border-top-left-radius: var(--radius-md); border-bottom-left-radius: var(--radius-md);",
    bottom_left: "align-self: flex-start; margin-top: auto; border-top-right-radius: var(--radius-md);",
    bottom: "align-self: center; margin-top: auto; border-top-left-radius: var(--radius-md); border-top-right-radius: var(--radius-md);",
    bottom_right: "align-self: flex-end; margin-top: auto; border-top-left-radius: var(--radius-md);"
};

/**
 * Verifies if a string is a valid `Placements` key.  
 */
export function is_valid_placement(placement: string): boolean {
    for (const key of Object.keys(Placements)) {
        if (placement === key) return true;
    }
    return false
}