<script lang="ts">
import Logo from '../assets/logotipo.png'
import Icon from "@iconify/svelte";

</script>

<aside class="h-screen w-xs bg-blue-night border-r border-white/5 flex flex-col">
    <div class="mx-4 pt-5">
        <img src="{Logo}" alt="" class="w-54 h-18">
    </div>
    <div class="border-b border-white/5 mx-4 py-4">
        <span class="uppercase text-muted-raspberry font-JetBrains-Mono text-lg">navegación</span>
        <nav>
            <ul class="text-muted-raspberry flex flex-col gap-2 font-JetBrains-Mono">
                <a href="/"><li class="hover:text-white flex items-center gap-1.5 hover:bg-primary px-2 py-2 rounded-lg"><Icon icon="fa6-regular:compass" />Explorar</li></a>
                <a href="/"><li class="hover:text-white flex items-center gap-1.5 hover:bg-primary px-2 py-2 rounded-lg"><Icon icon="andrsrxn:users" />Artistas</li></a>
                <a href="/"><li class="hover:text-white flex items-center gap-1.5 hover:bg-primary px-2 py-2 rounded-lg"><Icon icon="cil:album" />Álbumes</li></a>
                <a href="/"><li class="hover:text-white flex items-center gap-1.5 hover:bg-primary px-2 py-2 rounded-lg"><Icon icon="iconoir:album-open" />Biblioteca</li></a>
            </ul>
        </nav>
    </div>
    <div class="mx-4 pt-2">
        <span class="uppercase text-muted-raspberry font-JetBrains-Mono text-lg">Artistas rápidos</span>
        <nav>
            <ul class="text-muted-raspberry flex flex-col gap-2 font-JetBrains-Mono">
                <li class="hover:text-white gap-1.5 hover:bg-primary px-2 py-2 rounded-lg"><img src="" alt="">The Weeknd</li>
                <li class="hover:text-white gap-1.5 hover:bg-primary px-2 py-2 rounded-lg">Daft Punk</li>
                <li class="hover:text-white gap-1.5 hover:bg-primary px-2 py-2 rounded-lg">Kavinsky</li>
                <li class="hover:text-white gap-1.5 hover:bg-primary px-2 py-2 rounded-lg">Carpenter Brut</li>
            </ul>
        </nav>
    </div>
    <div class="mt-auto flex items-center justify-between px-4 pb-5">
        <span class="font-Jakarta-sans text-primary flex items-center gap-1"><Icon icon="nrk:bullet-point-expressive" class='text-tertiary' />Audio Hi-Fi 96kHz</span>
        <span class="font-Jakarta-sans text-primary">FLAC</span>
    </div>
</aside>