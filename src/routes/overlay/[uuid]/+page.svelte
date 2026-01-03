<script lang="ts">
    import { get_rank_from_elo, Placements, type OverlayData } from "$lib";
    import { onMount } from "svelte";
    import type { PageProps } from "./$types";
    import { get_latest_match, get_user, type MatchInfo } from "$lib/ranked";
    import NumberFlow from "@number-flow/svelte";

    const { data }: PageProps = $props();

    let latest_match_id = 0;
    let overlay_data = $state<OverlayData>({
        elo_rank: -1,
        elo: 0,
        elo_gain: 0,
        elo_lost: 0,
        rank: 0,
        wins: 0,
        losts: 0,
    });

    function update_data_from_match(match: MatchInfo) {
        const change = match.changes.find((v) => v.uuid === data.uuid)!;
        // only change elo relevant information if its not a placement match (change exists)
        if (change.change) {
            overlay_data.elo = change.eloRate + change.change;
            overlay_data.elo_rank = get_rank_from_elo(overlay_data.elo);

            if (change.change > 0) {
                overlay_data.elo_gain += change.change;
            } else if (change.change < 0) {
                overlay_data.elo_lost += Math.abs(change.change);
            }

            const player = match.players.find((v) => v.uuid === data.uuid)!;
            overlay_data.rank = player.eloRank;
        }

        if (match.result.uuid === data.uuid) {
            overlay_data.wins += 1;
        } else {
            overlay_data.losts += 1;
        }
    }

    function set_data_from_init(match: MatchInfo) {
        // on init we just want to populate "empty" fields
        // elo_rank, elo, rank

        const change = match.changes.find((v) => v.uuid === data.uuid)!;
        // if no change, its a placement match and we bail from setting anything
        if (!change.change) return;

        overlay_data.elo = change.eloRate + change.change;
        overlay_data.elo_rank = get_rank_from_elo(overlay_data.elo);

        const player = match.players.find((v) => v.uuid === data.uuid)!;
        overlay_data.rank = player.eloRank;
    }

    async function update_interval() {
        try {
            const match = await get_latest_match(data.uuid);
            // if the same id as the latest stored one, no new match has happened
            if (match.id === latest_match_id) {
                // we dont got a new match but we still want to update elo rank n stuff incase someone else gets ahead so its accurate
                try {
                    const user = await get_user(data.uuid);
                    overlay_data.elo = user.eloRate;
                    overlay_data.rank = user.eloRank;
                } catch (e) {
                    console.log(e);
                }

                return;
            }
            // new match
            latest_match_id = match.id;

            update_data_from_match(match);
        } catch (e) {
            console.log(e);
        }
    }

    onMount(async () => {
        try {
            const init_match = await get_latest_match(data.uuid);
            latest_match_id = init_match.id;
            set_data_from_init(init_match);
        } catch (e) {
            console.log(e);
        }

        // Check data once every minute
        const interval = setInterval(update_interval, 60 * 1000);

        () => {
            clearInterval(interval);
        };
    });
</script>

<div
    class="bg-neutral-950/85 shadow-2xl text-xl px-4 py-2 flex gap-2 w-116 justify-between drop-shadow-[0_0.25rem_0.5rem_rgba(0,0,0,0.5)]"
    style={Placements[data.placement]}
>
    <div class="flex gap-2 w-fit items-end">
        <img
            src="/icons/rank_{overlay_data.elo_rank ?? -1}.png"
            alt=""
            style="image-rendering: pixelated;"
            class="h-full self-center"
        />

        <NumberFlow value={overlay_data.elo} normal-flow />

        <p class="text-neutral-400 text-nowrap text-base">
            (+<NumberFlow value={overlay_data.elo_gain} smol-flow /> -<NumberFlow
                value={overlay_data.elo_lost}
                smol-flow
            />)
        </p>

        <NumberFlow value={overlay_data.rank} prefix="#" smol-flow />
    </div>

    <div class="flex gap-2 items-center">
        <img
            src="/icons/game_win.png"
            alt=""
            style="image-rendering: pixelated;"
            class="w-5 h-5"
        />

        <NumberFlow value={overlay_data.wins} game-win-flow />
        <NumberFlow value={overlay_data.losts} game-lose-flow />

        <img
            src="/icons/game_lost.png"
            alt=""
            style="image-rendering: pixelated;"
            class="w-5 h-5"
        />

        <img
            src="https://api.mineatar.io/face/{data.uuid}"
            alt=""
            style="image-rendering: pixelated;"
            class="w-5 h-5"
        />
    </div>
</div>

<style>
    :global(number-flow-svelte[smol-flow]) {
        font-size: 1rem;
        color: #a1a1a1;
        filter: drop-shadow(0.2rem 0.2rem 0px rgb(40.25, 40.25, 40.25));
    }
    :global(number-flow-svelte[normal-flow]) {
        font-size: 1.25rem;
        color: #d4d4d4;
        filter: drop-shadow(0.2rem 0.2rem 0px rgb(53, 53, 53));
    }

    :global(number-flow-svelte[game-win-flow]) {
        font-size: 1.25rem;
        color: oklch(76.8% 0.233 130.85);
        filter: drop-shadow(0.2rem 0.2rem 0px rgb(31, 51.75, 0));
    }
    :global(number-flow-svelte[game-lose-flow]) {
        font-size: 1.25rem;
        color: oklch(64.5% 0.246 16.439);
        filter: drop-shadow(0.2rem 0.2rem 0px rgb(63.75, 8, 21.5));
    }
</style>
