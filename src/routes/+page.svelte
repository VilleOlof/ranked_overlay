<script lang="ts">
    import { get_text_shadow, is_valid_placement, Placements } from "$lib";
    import { get_user, type User } from "$lib/ranked";

    let placement = $state("top_right");
    let username = $state("");
    let latest_user = $state<User | null>(null);
    let link = $state<string | null>(null);

    async function display_user() {
        if (!username) return;
        // the function arg is "uuid", but username works too
        try {
            const user = await get_user(username);
            latest_user = user;
            get_link();
        } catch (e) {
            alert(JSON.parse((e as Error).message).data.error);
        }
    }

    function get_link() {
        if (!latest_user) return;

        const base = window.location.origin;
        link = `${base}/overlay/${latest_user.uuid}?placement=${placement}`;
    }

    const text_shadow = get_text_shadow("#d4d4d4");
</script>

<div
    class="bg-neutral-950 w-full h-full flex items-center justify-center flex-col gap-4 overflow-auto"
>
    <h1 class="text-4xl" style={text_shadow}>Smol Ranked Overlay</h1>

    <p class="text-balance text-sm max-w-150 text-center" style={text_shadow}>
        A simple, smol OBS overlay that displays just the most important ranked
        session information in a nice visual.
    </p>
    <p class="text-balance text-sm max-w-150 text-center" style={text_shadow}>
        The current session counts from the start of you showing the overlay (it
        activating) in OBS.
    </p>

    <div class="flex gap-8 my-5">
        <div class="flex flex-col gap-2">
            <h2 class="text-4xl" style={text_shadow}>Browser source link</h2>

            <div class="flex gap-1">
                <input
                    type="text"
                    bind:value={username}
                    placeholder="minecraft username..."
                    class="bg-neutral-900 px-4 py-1 outline-none w-full hover:bg-neutral-800 active:bg-neutral-700 transition-colors"
                />
                <button
                    onclick={display_user}
                    class="bg-neutral-900 px-4 cursor-pointer hover:bg-neutral-800 active:bg-neutral-700 transition-colors"
                    >Get</button
                >
            </div>

            {#if latest_user}
                <div class="flex gap-1 ml-4">
                    <img
                        style="image-rendering: pixelated;"
                        src="https://api.mineatar.io/face/{latest_user.uuid}"
                        alt=""
                        class="w-6 h-6"
                    />
                    <p style={text_shadow}>{latest_user.uuid}</p>
                </div>
            {:else}
                <p style={text_shadow}>...</p>
            {/if}

            <div class="flex flex-col gap-1">
                <p class="text-xl" style={text_shadow}>Placement</p>

                <select
                    class="bg-neutral-900 px-4 py-1 w-fit"
                    onchange={(e) => {
                        const value = (e.target! as HTMLSelectElement).value;
                        if (is_valid_placement(value)) placement = value;
                        get_link();
                    }}
                >
                    <option value="top_left">Top left</option>
                    <option value="top">Top</option>
                    <option value="top_right">Top Right</option>
                    <option value="left">Left</option>
                    <option value="right">Right</option>
                    <option value="bottom_left">Bottom left</option>
                    <option value="bottom">Bottom</option>
                    <option value="bottom_right">Bottom right</option>
                </select>

                <div class="w-96 h-54 bg-neutral-900 flex flex-col">
                    <button
                        class="bg-sky-300 w-20 h-4"
                        style={Placements[placement]}
                        aria-label={placement}
                    ></button>
                </div>
            </div>

            {#if link}
                <button
                    class="max-w-80 text-neutral-400 whitespace-break-spaces wrap-break-word text-left p-2 cursor-pointer hover:text-neutral-100 active:text-neutral-200 transition-colors"
                    onclick={() => {
                        if (link) {
                            navigator.clipboard.writeText(link);
                            alert("copied link to clipboard");
                        }
                    }}
                    style={text_shadow}>{link}</button
                >
                <a
                    href={link}
                    target="_blank"
                    class="underline transition-colors hover:text-neutral-100 active:text-neutral-200"
                    >preview here in browser</a
                >
            {:else}
                <p class="text-neutral-400" style={text_shadow}>
                    get a user to generate a link
                </p>
            {/if}
        </div>

        <div class="flex flex-col gap-4§">
            <div class="flex flex-col gap-1">
                <p class="text-4xl" style={text_shadow}>OBS</p>

                <p class="text-wrap max-w-96">
                    - Add a new <span class="text-sky-600">Browser Source</span>
                    into your scene
                </p>
                <p class="text-wrap max-w-96">
                    - Copy the <span class="text-fuchsia-600">link</span> from
                    above and paste into the
                    <span class="text-fuchsia-600">URL</span> field.
                </p>
                <p class="text-wrap max-w-96">
                    - Change the <span class="text-emerald-500">width</span> to
                    <span class="text-emerald-500">1920</span>
                    and
                    <span class="text-orange-600">height</span>
                    to <span class="text-orange-600">1080</span>
                </p>
                <p class="text-wrap max-w-96">
                    - Remove all of the <span class="text-yellow-600"
                        >Custom CSS</span
                    >
                </p>
                <p class="text-wrap max-w-96">
                    - Click <span class="text-pink-600">OK</span>
                </p>
            </div>

            <p
                class="text-balance text-xs text-center text-neutral-400 max-w-80"
                style={text_shadow}
            >
                note that this is very specialized to what i wanted so uhm, no
                tech support
            </p>

            <a
                href="https://github.com/VilleOlof/ranked_overlay"
                class="underline text-neutral-400 transition-colors text-sm hover:text-neutral-100 active:text-neutral-200"
                >Github</a
            >
        </div>
    </div>
</div>
