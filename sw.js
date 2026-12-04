const STATIC_CACHE = 'julia-site-v162';
const STATIC_CORE_CACHE = 'julia-static-core';    
const ASSETS = [
    "745596f4-2947-4d89-955f-f4148e07d22a/804b0424-9932-4e10-9874-0d2980fe87a6.html",
    "js/VersionCore.js",
    "v162/745596f4-2947-4d89-955f-f4148e07d22a/diary.json",
    "v162/745596f4-2947-4d89-955f-f4148e07d22a/index.html",
    "v162/745596f4-2947-4d89-955f-f4148e07d22a/lyrics.html",
    "v162/745596f4-2947-4d89-955f-f4148e07d22a/songs.json",
    "v162/artwork/a_cinque_metri_dal_cielo.webp",
    "v162/artwork/a_slow_blossoming_rose.webp",
    "v162/artwork/alejandro.webp",
    "v162/artwork/alta_tensione.webp",
    "v162/artwork/antitoxic.webp",
    "v162/artwork/autumns_whisper.webp",
    "v162/artwork/avalanche.webp",
    "v162/artwork/betrayal.webp",
    "v162/artwork/big_dreams_shine.webp",
    "v162/artwork/big_dreams_shine_live.webp",
    "v162/artwork/bite_of_the_night.webp",
    "v162/artwork/black_cat_bones.webp",
    "v162/artwork/boring.webp",
    "v162/artwork/brainrot.webp",
    "v162/artwork/brooklyn.webp",
    "v162/artwork/buckn_the_bain.webp",
    "v162/artwork/buio_perfetto.webp",
    "v162/artwork/buona_panigale.webp",
    "v162/artwork/cheerleader.webp",
    "v162/artwork/christmas_oratorio.webp",
    "v162/artwork/coffee_in_amsterdam.webp",
    "v162/artwork/cool_fire.webp",
    "v162/artwork/cuore_di_lupa.webp",
    "v162/artwork/dancing_on_your_grave.webp",
    "v162/artwork/date_disaster.webp",
    "v162/artwork/deep_blue.webp",
    "v162/artwork/deepdive_1.webp",
    "v162/artwork/deepdive_2.webp",
    "v162/artwork/default.webp",
    "v162/artwork/delta_blues.webp",
    "v162/artwork/digital_ghost.webp",
    "v162/artwork/disco_flashback.webp",
    "v162/artwork/disco_flashback_2.webp",
    "v162/artwork/disposable.webp",
    "v162/artwork/distortion.webp",
    "v162/artwork/domenica_in_giardino.webp",
    "v162/artwork/drunk_not_dumb.webp",
    "v162/artwork/duecento_all_ora.webp",
    "v162/artwork/dynamite.webp",
    "v162/artwork/electric_hearts.webp",
    "v162/artwork/embers_and_sparks.webp",
    "v162/artwork/esultate_gioite.webp",
    "v162/artwork/faro_nel_temporale.webp",
    "v162/artwork/fences_down.webp",
    "v162/artwork/ferro_e_canna.webp",
    "v162/artwork/fine_apnea.webp",
    "v162/artwork/fine_apnea_2.webp",
    "v162/artwork/fire_in_my_veins.webp",
    "v162/artwork/first_steps_to_stardom.webp",
    "v162/artwork/fog_of_fear.webp",
    "v162/artwork/forever.webp",
    "v162/artwork/fornello_rosso.webp",
    "v162/artwork/four_chords_later.webp",
    "v162/artwork/friday_night.webp",
    "v162/artwork/from_first_steps_to_stardom.webp",
    "v162/artwork/frost_and_friction.webp",
    "v162/artwork/frozen_heart.webp",
    "v162/artwork/fuoco_nel_legno.webp",
    "v162/artwork/fuori_dai_piedi.webp",
    "v162/artwork/fuori_dai_piedi_live.webp",
    "v162/artwork/fuori_dai_piedi_live_v6.webp",
    "v162/artwork/garage_band.webp",
    "v162/artwork/ghost_in_the_garden.webp",
    "v162/artwork/god_save_the_king.webp",
    "v162/artwork/golden_days.webp",
    "v162/artwork/good_enough.webp",
    "v162/artwork/happy_birthday_in_heaven.webp",
    "v162/artwork/haunted_haven.webp",
    "v162/artwork/heart_of_fire_and_ice.webp",
    "v162/artwork/her_first_truck.webp",
    "v162/artwork/hes_still_here.webp",
    "v162/artwork/hes_still_here_2026.webp",
    "v162/artwork/home_now.webp",
    "v162/artwork/howling_wolves.webp",
    "v162/artwork/hurricane.webp",
    "v162/artwork/hypocrites.webp",
    "v162/artwork/i_hate_you.webp",
    "v162/artwork/i_love_school.webp",
    "v162/artwork/i_scream.webp",
    "v162/artwork/i_tuoi_piccoli_disordini.webp",
    "v162/artwork/il_passo_solitario.webp",
    "v162/artwork/il_primo_rocker.webp",
    "v162/artwork/il_segreto_della_notte_santa.webp",
    "v162/artwork/insatiable.webp",
    "v162/artwork/insult_the_ones_you_love.webp",
    "v162/artwork/introverted_girl.webp",
    "v162/artwork/jet_set.webp",
    "v162/artwork/julia_and_friends.webp",
    "v162/artwork/just_a_vibe.webp",
    "v162/artwork/just_wants_to_be_loved.webp",
    "v162/artwork/l_oro_di_cartone.webp",
    "v162/artwork/l_ultimo_adesso.webp",
    "v162/artwork/la_morte_di_cenerentola.webp",
    "v162/artwork/la_sposa_del_tuono.webp",
    "v162/artwork/la_sposa_del_tuono_live.webp",
    "v162/artwork/last_exit.webp",
    "v162/artwork/left_lane_legend.webp",
    "v162/artwork/little_butterflies.webp",
    "v162/artwork/luce_rossa.webp",
    "v162/artwork/luck_for_granted.webp",
    "v162/artwork/maybe_they_knew.webp",
    "v162/artwork/mind_the_gap.webp",
    "v162/artwork/moto_rossa_di_natale.webp",
    "v162/artwork/my_foundation.webp",
    "v162/artwork/my_sweet_little_star.webp",
    "v162/artwork/natale_al_nord.jpg",
    "v162/artwork/natale_al_nord.webp",
    "v162/artwork/need_for_speed.webp",
    "v162/artwork/nessun_dorma.webp",
    "v162/artwork/nice_girl.webp",
    "v162/artwork/notte_di_silenzio_2.webp",
    "v162/artwork/nuora_selvaggia.webp",
    "v162/artwork/o_sanctissima.webp",
    "v162/artwork/one_in_a_quarter_billion.webp",
    "v162/artwork/one_pulse.webp",
    "v162/artwork/paradox_love.webp",
    "v162/artwork/password_expired.webp",
    "v162/artwork/password_expired_live.webp",
    "v162/artwork/pathetique.webp",
    "v162/artwork/peaks_of_gold.webp",
    "v162/artwork/play_it_again.webp",
    "v162/artwork/private_lake.webp",
    "v162/artwork/radio_trash.webp",
    "v162/artwork/regina_di_niente.webp",
    "v162/artwork/resti_qui.webp",
    "v162/artwork/ride_the_groove.webp",
    "v162/artwork/rocker_songwriter.webp",
    "v162/artwork/rosso_panigale.webp",
    "v162/artwork/sailing_on_open_water.webp",
    "v162/artwork/sanctified_sinner.webp",
    "v162/artwork/sanctuary_riot.webp",
    "v162/artwork/scendi_dalla_sella.webp",
    "v162/artwork/schools_out.webp",
    "v162/artwork/set_the_spirit_free.webp",
    "v162/artwork/settembre_mi_guarda.jpg",
    "v162/artwork/settembre_mi_guarda.webp",
    "v162/artwork/siblings.webp",
    "v162/artwork/skeleton_dance.webp",
    "v162/artwork/slippery_road.webp",
    "v162/artwork/social_lubricant.webp",
    "v162/artwork/soulmate.webp",
    "v162/artwork/southern_belle.webp",
    "v162/artwork/southern_heat.webp",
    "v162/artwork/southerns_eve.webp",
    "v162/artwork/spacca_il_cristallo.webp",
    "v162/artwork/spooky.webp",
    "v162/artwork/spring.webp",
    "v162/artwork/storia_di_natale_I.webp",
    "v162/artwork/storia_di_natale_II.webp",
    "v162/artwork/storm_of_the_abyss.webp",
    "v162/artwork/summers_farewell.webp",
    "v162/artwork/surfing_girl_wild_and_free.webp",
    "v162/artwork/tabby_gonzalez.webp",
    "v162/artwork/the_city_i_long_for.webp",
    "v162/artwork/the_dive.webp",
    "v162/artwork/the_hard_way.webp",
    "v162/artwork/the_hook.webp",
    "v162/artwork/the_quiet_kind.webp",
    "v162/artwork/the_rhythm_of_the_fox.webp",
    "v162/artwork/the_rhythm_of_you.webp",
    "v162/artwork/the_sharpened_bow.webp",
    "v162/artwork/the_sirens_anchor.webp",
    "v162/artwork/the_soft_return.webp",
    "v162/artwork/the_steel_winged_swan.webp",
    "v162/artwork/this_is_fine.webp",
    "v162/artwork/tide_on_stone.webp",
    "v162/artwork/toccata.webp",
    "v162/artwork/trick_or_treat.webp",
    "v162/artwork/turbine_di_natale.webp",
    "v162/artwork/un_cuore_sincero.webp",
    "v162/artwork/un_docile_arco.webp",
    "v162/artwork/un_tuffo_al_cuore.webp",
    "v162/artwork/uncaged.webp",
    "v162/artwork/upon_a_winding_trail.webp",
    "v162/artwork/venezia.webp",
    "v162/artwork/verona.webp",
    "v162/artwork/vetro_di_genova.webp",
    "v162/artwork/weekend.webp",
    "v162/artwork/whiteout.webp",
    "v162/artwork/winterstorm.webp",
    "v162/css/style 20260815_1400.css",
    "v162/css/style 20261007_1800.css",
    "v162/css/style copy.css",
    "v162/css/style.css",
    "v162/datenschutz.html",
    "v162/essays/diffusion 20261117_1941.html",
    "v162/essays/diffusion.html",
    "v162/essays/embeddings.html",
    "v162/essays/essay1.html",
    "v162/essays/gemini-code-1782138112807.html",
    "v162/essays/ssm.html",
    "v162/essays/transformers.html",
    "v162/images/Guitar-in-Dolomites.webp",
    "v162/images/Hero.webp",
    "v162/images/Hero_1.webp",
    "v162/images/Hero_1_Square.webp",
    "v162/images/Hero_2.webp",
    "v162/images/Julia-skiing-Dolomites.webp",
    "v162/images/Stage_1.webp",
    "v162/images/Stage_2.webp",
    "v162/images/Stage_3.webp",
    "v162/images/Stage_4.webp",
    "v162/images/Stage_5.webp",
    "v162/images/Stage_6.webp",
    "v162/images/Stage_7.webp",
    "v162/images/Stage_8.webp",
    "v162/images/embeddings_music.webp",
    "v162/images/embeddings_words.webp",
    "v162/images/icons/app_icon_192 copy.png",
    "v162/images/icons/app_icon_192.png",
    "v162/images/icons/app_icon_512 copy.png",
    "v162/images/icons/app_icon_512.png",
    "v162/images/julia_embeddings.webp",
    "v162/images/julia_ssm_equations.webp",
    "v162/images/password_expired_live.webp",
    "v162/images/podcasts.webp",
    "v162/images/southern_belle.webp",
    "v162/images/ssm_diagram.webp",
    "v162/images/surfing_girl_wild_and_free.webp",
    "v162/images/under_the_hood.webp",
    "v162/images/witch.webp",
    "v162/impressum.html",
    "v162/index.html",
    "v162/js/DiaryService.js",
    "v162/js/Director.js",
    "v162/js/Main 20260319_1300.js",
    "v162/js/Main.js",
    "v162/js/PickerDrum.js",
    "v162/js/Placeholder.js",
    "v162/js/Player.js",
    "v162/js/SongCollection.js",
    "v162/js/SongService.js",
    "v162/js/VersionCore.js",
    "v162/js/ffmpeg.min.js",
    "v162/js/lucide.js",
    "v162/js/tailwindcss.js",
    "v162/js/tex-mml-chtml.js",
    "v162/legal_notice.html",
    "v162/manifest.json",
    "v162/placeholder/footer.html",
    "v162/placeholder/header.html",
    "v162/privacy_policy.html"
];
const STATIC_CORE_ASSETS = [
    "js/VersionCore.js"
];

self.addEventListener('install', event => {
    event.waitUntil(
        Promise.all([
                    caches.open(STATIC_CACHE).then(cache => cache.addAll(ASSETS)),
                    caches.open(STATIC_CORE_CACHE).then(cache => cache.addAll(STATIC_CORE_ASSETS))
                ])
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys.filter(key => key !== STATIC_CACHE && key.startsWith('julia-site-v'))
                    .map(key => caches.delete(key))
            );
        })
    );
});

// Central fetch handler with special cases for VersionCore.js and MP3 files
self.addEventListener('fetch', event => {
    const url = new URL(event.request.url);
    const fileName = url.pathname.split('/').pop(); // Variable für Logging

    // 1. Special treatment: VersionCore.js (Network-First)
    if (url.pathname.endsWith('VersionCore.js')) {
        event.respondWith(
            fetch(event.request)
                .then(response => {
                    console.log(`%c[SW] NETWORK-FIRST: Loading ${fileName} from Cloud`, 'color: #10b981');
                    const responseClone = response.clone();
                    caches.open(STATIC_CORE_CACHE).then(cache => {
                        cache.put(event.request, responseClone);
                    });
                    return response;
                })
                .catch(() => {
                    console.warn(`%c[SW] OFFLINE-FALLBACK: Serving ${fileName} from Cache`, 'color: #f59e0b');
                    return caches.match(event.request);
                })
        );
        return;
    }

    // 2. Special treatment: MP3-Audio (Cache-First mit Range-Support für mobiles Spulen)
    if (url.pathname.endsWith('.mp3')) {
        event.respondWith(
            caches.match(event.request, { ignoreSearch: true })
                .then(response => {
                    if (response) {
                        console.log(`%c[SW] CACHE-HIT (Audio): Serving ${fileName} from local storage`, 'color: #d946ef');
                        return handleAudioRangeRequest(event.request, response);
                    }
                    console.log(`%c[SW] CACHE-MISS (Audio): Fetching ${fileName} from Network`, 'color: #3b82f6');
                    return fetch(event.request);
                })
        );
        return;
    }    

    // 3. Standard treatment: All other assets (Cache-First)
    event.respondWith(
        caches.match(event.request).then(response => {
            if (response) {
                // Only important for HTML/JSON files to log cache hits, others can be silent
                if(url.pathname.endsWith('.html') || url.pathname.endsWith('.json')) {
                    console.log(`%c[SW] CACHE-HIT: ${fileName}`, 'color: #94a3b8');
                }
                return response;
            }
            return fetch(event.request);
        })
    );
});

/**
 * Schneidet für Range-Requests die passenden Bytes aus dem Cache-Objekt heraus
 * und gibt Status 206 Partial Content zurück (wichtig für Android & iOS Seek).
 */
async function handleAudioRangeRequest(request, cachedResponse) {
    const rangeHeader = request.headers.get('range');

    // Wenn der Browser ganz normal abspielt (ohne Spulen), die gecachte Datei wie gewohnt liefern
    if (!rangeHeader) {
        return cachedResponse;
    }

    try {
        const arrayBuffer = await cachedResponse.arrayBuffer();
        const totalLength = arrayBuffer.byteLength;

        // Byte-Range parsen, z.B. "bytes=1048576-"
        const bytesMatch = rangeHeader.match(/bytes=(\d+)-(\d+)?/);
        if (!bytesMatch) {
            return cachedResponse;
        }

        const start = parseInt(bytesMatch[1], 10);
        const end = bytesMatch[2] ? parseInt(bytesMatch[2], 10) : totalLength - 1;

        // Teilbereich ausschneiden
        const slicedBuffer = arrayBuffer.slice(start, end + 1);

        return new Response(slicedBuffer, {
            status: 206,
            statusText: 'Partial Content',
            headers: {
                'Content-Type': cachedResponse.headers.get('Content-Type') || 'audio/mpeg',
                'Content-Range': `bytes ${start}-${end}/${totalLength}`,
                'Content-Length': slicedBuffer.byteLength,
                'Accept-Ranges': 'bytes'
            }
        });
    } catch (err) {
        console.error('[SW] Range processing failed, fallback to full response', err);
        return cachedResponse;
    }
}

self.addEventListener('message', (event) => {
    if (event.data === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});
