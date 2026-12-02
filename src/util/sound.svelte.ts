import clickSound from "../assets/click.wav";

export const sound = $state({ enabled: true });

let audio: HTMLAudioElement | undefined;

export function playClick() {
    if (!sound.enabled) return;
    audio ??= new Audio(clickSound);
    audio.currentTime = 0;
    audio.play().catch(() => {});
}
