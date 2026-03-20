<script lang="ts">
    import { goto } from "$app/navigation";
    import { currentWorldPathStore } from "$lib/stores";
    import { invoke } from "@tauri-apps/api/tauri";
    import { onMount } from "svelte";

    onMount(async () => {
        let path = $currentWorldPathStore;
        
        let contents: string = await invoke("deserialize_nbt_file", {path: path + "\\level.dat"});
        
        let data = JSON.parse(contents);
        console.log(data);
    });
</script>

<div class="flex w-full items-center justify-around">
    <div class="underline w-full text-center">Overview</div>
    <button class="hover:bg-gray-400 hover:cursor-pointer w-full text-center" on:click={async () => {
        await goto("/world/players");
    }}>Players</button>
    <button class="hover:bg-gray-400 hover:cursor-pointer w-full text-center" on:click={async () => {
        await goto("/world/viewer");
    }}>World</button>
</div>