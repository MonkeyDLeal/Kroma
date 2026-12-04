<script lang="ts">
    import Logo from '../assets/logotipo.png'
    import Icon from "@iconify/svelte";

    const { artistasList, open = false, onclose }: {
        artistasList: any[]
        open?: boolean
        onclose?: () => void
    } = $props()

    const enlaces = [
        { icon: "fa6-regular:compass", label: "Explorar" },
        { icon: "andrsrxn:users", label: "Artistas" },
        { icon: "cil:album", label: "Álbumes" },
        { icon: "iconoir:album-open", label: "Biblioteca" },
    ]
</script>

{#if open}
    <div
        class="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        onclick={() => onclose?.()}
        aria-hidden="true"
    ></div>
{/if}

<aside
    class={`fixed inset-y-0 left-0 z-50 flex h-screen w-72 shrink-0 flex-col border-r border-white/5 bg-blue-night transition-transform duration-300 ease-in-out lg:sticky lg:top-0 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}
>
    <div class="flex items-center justify-between px-4 pt-5">
        <img src={Logo} alt="Kroma" class="h-14 w-auto" />
        <button
            class="flex h-9 w-9 items-center justify-center rounded-full text-gris-lavanda transition hover:bg-white/10 hover:text-white lg:hidden"
            onclick={() => onclose?.()}
            aria-label="Cerrar menú"
        >
            <Icon icon="mdi:close" class="text-2xl" />
        </button>
    </div>

    <div class="mx-4 mt-4 border-b border-white/5 pb-4">
        <span class="font-JetBrains-Mono text-xs uppercase tracking-widest text-gris-muted">Navegación</span>
        <nav class="mt-3">
            <ul class="flex flex-col gap-1 font-Jakarta-sans text-sm">
                {#each enlaces as enlace}
                    <li>
                        <a
                            href="/"
                            class="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-gris-lavanda transition hover:bg-primary hover:text-white"
                        >
                            <Icon icon={enlace.icon} class="text-lg" />
                            {enlace.label}
                        </a>
                    </li>
                {/each}
            </ul>
        </nav>
    </div>

    <div class="mx-4 mt-4 flex-1 overflow-y-auto scrollbar-none">
        <span class="font-JetBrains-Mono text-xs uppercase tracking-widest text-gris-muted">Artistas rápidos</span>
        <nav class="mt-3">
            <ul class="flex flex-col gap-1 font-Jakarta-sans text-sm">
                {#each artistasList as artista}
                    <li
                        class="cursor-pointer truncate rounded-lg px-3 py-2 text-gris-lavanda transition hover:bg-primary hover:text-white"
                    >
                        {artista.name}
                    </li>
                {/each}
            </ul>
        </nav>
    </div>

    <div class="mt-4 flex items-center justify-between gap-2 border-t border-white/5 px-4 py-4">
        <span class="flex items-center gap-1.5 font-Jakarta-sans text-xs text-gris-lavanda">
            <Icon icon="nrk:bullet-point-expressive" class="text-base text-secondary" />
            Audio Hi-Fi 96kHz
        </span>
        <span class="rounded-md bg-white/5 px-2 py-1 font-Jakarta-sans text-xs font-semibold text-secondary">FLAC</span>
    </div>
</aside>
