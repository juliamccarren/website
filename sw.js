const STATIC_CACHE = 'julia-site-v160';
const STATIC_CORE_CACHE = 'julia-static-core';    
const ASSETS = [
    "745596f4-2947-4d89-955f-f4148e07d22a/804b0424-9932-4e10-9874-0d2980fe87a6.html",
    "js/VersionCore.js",
    "v160/745596f4-2947-4d89-955f-f4148e07d22a/diary.json",
    "v160/745596f4-2947-4d89-955f-f4148e07d22a/index.html",
    "v160/745596f4-2947-4d89-955f-f4148e07d22a/lyrics.html",
    "v160/745596f4-2947-4d89-955f-f4148e07d22a/songs.json",
    "v160/artwork/a_cinque_metri_dal_cielo.webp",
    "v160/artwork/a_slow_blossoming_rose.webp",
    "v160/artwork/alejandro.webp",
    "v160/artwork/alta_tensione.webp",
    "v160/artwork/antitoxic.webp",
    "v160/artwork/autumns_whisper.webp",
    "v160/artwork/avalanche.webp",
    "v160/artwork/betrayal.webp",
    "v160/artwork/big_dreams_shine.webp",
    "v160/artwork/big_dreams_shine_live.webp",
    "v160/artwork/bite_of_the_night.webp",
    "v160/artwork/black_cat_bones.webp",
    "v160/artwork/boring.webp",
    "v160/artwork/brainrot.webp",
    "v160/artwork/brooklyn.webp",
    "v160/artwork/buckn_the_bain.webp",
    "v160/artwork/buio_perfetto.webp",
    "v160/artwork/cheerleader.webp",
    "v160/artwork/christmas_oratorio.webp",
    "v160/artwork/coffee_in_amsterdam.webp",
    "v160/artwork/cool_fire.webp",
    "v160/artwork/cuore_di_lupa.webp",
    "v160/artwork/dancing_on_your_grave.webp",
    "v160/artwork/date_disaster.webp",
    "v160/artwork/deep_blue.webp",
    "v160/artwork/deepdive_1.webp",
    "v160/artwork/deepdive_2.webp",
    "v160/artwork/default.webp",
    "v160/artwork/delta_blues.webp",
    "v160/artwork/digital_ghost.webp",
    "v160/artwork/disco_flashback.webp",
    "v160/artwork/disco_flashback_2.webp",
    "v160/artwork/disposable.webp",
    "v160/artwork/distortion.webp",
    "v160/artwork/domenica_in_giardino.webp",
    "v160/artwork/drunk_not_dumb.webp",
    "v160/artwork/duecento_all_ora.webp",
    "v160/artwork/dynamite.webp",
    "v160/artwork/electric_hearts.webp",
    "v160/artwork/embers_and_sparks.webp",
    "v160/artwork/esultate_gioite.webp",
    "v160/artwork/faro_nel_temporale.webp",
    "v160/artwork/fences_down.webp",
    "v160/artwork/ferro_e_canna.webp",
    "v160/artwork/fine_apnea.webp",
    "v160/artwork/fine_apnea_2.webp",
    "v160/artwork/fire_in_my_veins.webp",
    "v160/artwork/first_steps_to_stardom.webp",
    "v160/artwork/fog_of_fear.webp",
    "v160/artwork/forever.webp",
    "v160/artwork/fornello_rosso.webp",
    "v160/artwork/four_chords_later.webp",
    "v160/artwork/friday_night.webp",
    "v160/artwork/from_first_steps_to_stardom.webp",
    "v160/artwork/frost_and_friction.webp",
    "v160/artwork/frozen_heart.webp",
    "v160/artwork/fuoco_nel_legno.webp",
    "v160/artwork/fuori_dai_piedi.webp",
    "v160/artwork/fuori_dai_piedi_live.webp",
    "v160/artwork/fuori_dai_piedi_live_v6.webp",
    "v160/artwork/garage_band.webp",
    "v160/artwork/ghost_in_the_garden.webp",
    "v160/artwork/god_save_the_king.webp",
    "v160/artwork/golden_days.webp",
    "v160/artwork/good_enough.webp",
    "v160/artwork/happy_birthday_in_heaven.webp",
    "v160/artwork/haunted_haven.webp",
    "v160/artwork/heart_of_fire_and_ice.webp",
    "v160/artwork/her_first_truck.webp",
    "v160/artwork/hes_still_here.webp",
    "v160/artwork/hes_still_here_2026.webp",
    "v160/artwork/home_now.webp",
    "v160/artwork/howling_wolves.webp",
    "v160/artwork/hurricane.webp",
    "v160/artwork/hypocrites.webp",
    "v160/artwork/i_hate_you.webp",
    "v160/artwork/i_love_school.webp",
    "v160/artwork/i_scream.webp",
    "v160/artwork/i_tuoi_piccoli_disordini.webp",
    "v160/artwork/il_passo_solitario.webp",
    "v160/artwork/il_primo_rocker.webp",
    "v160/artwork/il_segreto_della_notte_santa.webp",
    "v160/artwork/insatiable.webp",
    "v160/artwork/insult_the_ones_you_love.webp",
    "v160/artwork/introverted_girl.webp",
    "v160/artwork/jet_set.webp",
    "v160/artwork/julia_and_friends.webp",
    "v160/artwork/just_a_vibe.webp",
    "v160/artwork/just_wants_to_be_loved.webp",
    "v160/artwork/l_oro_di_cartone.webp",
    "v160/artwork/l_ultimo_adesso.webp",
    "v160/artwork/la_morte_di_cenerentola.webp",
    "v160/artwork/la_sposa_del_tuono.webp",
    "v160/artwork/la_sposa_del_tuono_live.webp",
    "v160/artwork/last_exit.webp",
    "v160/artwork/left_lane_legend.webp",
    "v160/artwork/little_butterflies.webp",
    "v160/artwork/luce_rossa.webp",
    "v160/artwork/luck_for_granted.webp",
    "v160/artwork/maybe_they_knew.webp",
    "v160/artwork/mind_the_gap.webp",
    "v160/artwork/moto_rossa_di_natale.webp",
    "v160/artwork/my_foundation.webp",
    "v160/artwork/my_sweet_little_star.webp",
    "v160/artwork/natale_al_nord.jpg",
    "v160/artwork/natale_al_nord.webp",
    "v160/artwork/need_for_speed.webp",
    "v160/artwork/nessun_dorma.webp",
    "v160/artwork/nice_girl.webp",
    "v160/artwork/notte_di_silenzio_2.webp",
    "v160/artwork/nuora_selvaggia.webp",
    "v160/artwork/o_sanctissima.webp",
    "v160/artwork/one_in_a_quarter_billion.webp",
    "v160/artwork/one_pulse.webp",
    "v160/artwork/paradox_love.webp",
    "v160/artwork/password_expired.webp",
    "v160/artwork/password_expired_live.webp",
    "v160/artwork/pathetique.webp",
    "v160/artwork/peaks_of_gold.webp",
    "v160/artwork/play_it_again.webp",
    "v160/artwork/private_lake.webp",
    "v160/artwork/radio_trash.webp",
    "v160/artwork/regina_di_niente.webp",
    "v160/artwork/resti_qui.webp",
    "v160/artwork/ride_the_groove.webp",
    "v160/artwork/rocker_songwriter.webp",
    "v160/artwork/rosso_panigale.webp",
    "v160/artwork/sailing_on_open_water.webp",
    "v160/artwork/sanctified_sinner.webp",
    "v160/artwork/sanctuary_riot.webp",
    "v160/artwork/scendi_dalla_sella.webp",
    "v160/artwork/schools_out.webp",
    "v160/artwork/set_the_spirit_free.webp",
    "v160/artwork/settembre_mi_guarda.jpg",
    "v160/artwork/settembre_mi_guarda.webp",
    "v160/artwork/siblings.webp",
    "v160/artwork/skeleton_dance.webp",
    "v160/artwork/slippery_road.webp",
    "v160/artwork/social_lubricant.webp",
    "v160/artwork/soulmate.webp",
    "v160/artwork/southern_belle.webp",
    "v160/artwork/southern_heat.webp",
    "v160/artwork/southerns_eve.webp",
    "v160/artwork/spacca_il_cristallo.webp",
    "v160/artwork/spooky.webp",
    "v160/artwork/spring.webp",
    "v160/artwork/storia_di_natale_I.webp",
    "v160/artwork/storia_di_natale_II.webp",
    "v160/artwork/storm_of_the_abyss.webp",
    "v160/artwork/summers_farewell.webp",
    "v160/artwork/surfing_girl_wild_and_free.webp",
    "v160/artwork/tabby_gonzalez.webp",
    "v160/artwork/the_city_i_long_for.webp",
    "v160/artwork/the_dive.webp",
    "v160/artwork/the_hard_way.webp",
    "v160/artwork/the_hook.webp",
    "v160/artwork/the_quiet_kind.webp",
    "v160/artwork/the_rhythm_of_the_fox.webp",
    "v160/artwork/the_rhythm_of_you.webp",
    "v160/artwork/the_sharpened_bow.webp",
    "v160/artwork/the_sirens_anchor.webp",
    "v160/artwork/the_soft_return.webp",
    "v160/artwork/the_steel_winged_swan.webp",
    "v160/artwork/this_is_fine.webp",
    "v160/artwork/tide_on_stone.webp",
    "v160/artwork/toccata.webp",
    "v160/artwork/trick_or_treat.webp",
    "v160/artwork/turbine_di_natale.webp",
    "v160/artwork/un_cuore_sincero.webp",
    "v160/artwork/un_docile_arco.webp",
    "v160/artwork/un_tuffo_al_cuore.webp",
    "v160/artwork/uncaged.webp",
    "v160/artwork/upon_a_winding_trail.webp",
    "v160/artwork/venezia.webp",
    "v160/artwork/verona.webp",
    "v160/artwork/vetro_di_genova.webp",
    "v160/artwork/weekend.webp",
    "v160/artwork/whiteout.webp",
    "v160/artwork/winterstorm.webp",
    "v160/css/style 20260815_1400.css",
    "v160/css/style 20261007_1800.css",
    "v160/css/style copy.css",
    "v160/css/style.css",
    "v160/datenschutz.html",
    "v160/essays/diffusion 20261117_1941.html",
    "v160/essays/diffusion.html",
    "v160/essays/embeddings.html",
    "v160/essays/essay1.html",
    "v160/essays/gemini-code-1782138112807.html",
    "v160/essays/ssm.html",
    "v160/essays/transformers.html",
    "v160/images/Guitar-in-Dolomites.webp",
    "v160/images/Hero.webp",
    "v160/images/Hero_1.webp",
    "v160/images/Hero_1_Square.webp",
    "v160/images/Hero_2.webp",
    "v160/images/Julia-skiing-Dolomites.webp",
    "v160/images/Stage_1.webp",
    "v160/images/Stage_2.webp",
    "v160/images/Stage_3.webp",
    "v160/images/Stage_4.webp",
    "v160/images/Stage_5.webp",
    "v160/images/Stage_6.webp",
    "v160/images/Stage_7.webp",
    "v160/images/Stage_8.webp",
    "v160/images/embeddings_music.webp",
    "v160/images/embeddings_words.webp",
    "v160/images/icons/app_icon_192 copy.png",
    "v160/images/icons/app_icon_192.png",
    "v160/images/icons/app_icon_512 copy.png",
    "v160/images/icons/app_icon_512.png",
    "v160/images/julia_embeddings.webp",
    "v160/images/julia_ssm_equations.webp",
    "v160/images/password_expired_live.webp",
    "v160/images/podcasts.webp",
    "v160/images/southern_belle.webp",
    "v160/images/ssm_diagram.webp",
    "v160/images/surfing_girl_wild_and_free.webp",
    "v160/images/under_the_hood.webp",
    "v160/images/witch.webp",
    "v160/impressum.html",
    "v160/index.html",
    "v160/js/DiaryService.js",
    "v160/js/Director.js",
    "v160/js/Main 20260319_1300.js",
    "v160/js/Main.js",
    "v160/js/PickerDrum.js",
    "v160/js/Placeholder.js",
    "v160/js/Player.js",
    "v160/js/SongCollection.js",
    "v160/js/SongService.js",
    "v160/js/VersionCore.js",
    "v160/js/ffmpeg.min.js",
    "v160/js/lucide.js",
    "v160/js/tailwindcss.js",
    "v160/js/tex-mml-chtml.js",
    "v160/legal_notice.html",
    "v160/manifest.json",
    "v160/placeholder/footer.html",
    "v160/placeholder/header.html",
    "v160/privacy_policy.html"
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
