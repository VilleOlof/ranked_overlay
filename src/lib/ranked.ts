export type Response<T> = {
    status: string;
    data: T
};

// Im only typing the data i might or just actually need. These has shit ton of more data
// https://docs.mcsrranked.com/#objects-matchinfo
export type MatchInfo = {
    id: number;
    type: number;
    season: number;
    players: { uuid: string; nickname: string; eloRank: number; }[];
    changes: { uuid: string; change?: number; eloRate: number; }[];
    result: { uuid: string; time: number; };
};

// https://docs.mcsrranked.com/#users-identifier
export type User = {
    uuid: string;
    nickname: string;
    eloRate: number;
    eloRank: number;
};

// https://docs.mcsrranked.com
const MCSR_API: string = "https://mcsrranked.com/api";

/**
 * Returns the latest `ranked` match from said player.  
 * 
 * @param uuid The Minecraft UUID (can technically also be username)
 * @returns The latest ranked Match
 */
export async function get_latest_match(uuid: string): Promise<MatchInfo> {
    const res = await fetch(`${MCSR_API}/users/${uuid}/matches?sort=newest&type=2`);
    if (res.status !== 200) throw new Error(await res.text());

    const info: Response<MatchInfo[]> = await res.json();
    const match = info.data[0];

    return match;
}

/**
 * Gets user details from a player
 * 
 * @param uuid The Minecraft UUID (can technically also be username)
 * @returns The user
 */
export async function get_user(uuid: string): Promise<User> {
    const res = await fetch(`${MCSR_API}/users/${uuid}`);
    if (res.status !== 200) throw new Error(await res.text());

    const user: Response<User> = await res.json();

    return user.data;
}