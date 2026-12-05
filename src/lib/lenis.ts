import { writable } from "svelte/store";
import Lenis from 'lenis';

export const lenis = writable<Lenis | null>(null); //Svelte store