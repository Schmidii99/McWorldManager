<script lang="ts">
    import { goto } from "$app/navigation";
    import { decodeNbtFile } from "$lib/helper";
    import { currentWorldPathStore } from "$lib/stores";
    import { readDir } from "@tauri-apps/api/fs";
    import { onMount } from "svelte";

    let playerFileNames: Array<string> = [];

    onMount(async () => {
        let path = $currentWorldPathStore;

        // only add one file name per player (ignore .level.dat_old)
        await readDir(path + "\\playerdata\\").then((res: any) => {
            res.forEach((element: any) => {
                if (((element.name as string).split(".")[1] || "") != "dat") {
                    playerFileNames.push((element.name as string).split(".")[0]);
                }
            });
        });

        console.log(playerFileNames);
        
        console.log(await decodeNbtFile($currentWorldPathStore + "\\playerdata\\" + playerFileNames[0] + ".dat"));
    })

</script>

<div class="flex w-full items-center justify-around">
    <button class="hover:bg-gray-400 hover:cursor-pointer w-full text-center" on:click={async () => {
        await goto("/world/");
    }}>Overview</button>
    <button class="underline w-full text-center">Players</button>
    <button class="hover:bg-gray-400 hover:cursor-pointer w-full text-center" on:click={async () => {
        await goto("/world/viewer");
    }}>World</button>
</div>

<div>Players</div>