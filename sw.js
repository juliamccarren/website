const STATIC_CACHE = 'julia-site-v161';
const STATIC_CORE_CACHE = 'julia-static-core';    
const ASSETS = [
    "745596f4-2947-4d89-955f-f4148e07d22a/804b0424-9932-4e10-9874-0d2980fe87a6.html",
    "js/VersionCore.js",
    "v161/745596f4-2947-4d89-955f-f4148e07d22a/diary.json",
    "v161/745596f4-2947-4d89-955f-f4148e07d22a/index.html",
    "v161/745596f4-2947-4d89-955f-f4148e07d22a/lyrics.html",
    "v161/745596f4-2947-4d89-955f-f4148e07d22a/songs.json",
    "v161/artwork/a_cinque_metri_dal_cielo.webp",
    "v161/artwork/a_slow_blossoming_rose.webp",
    "v161/artwork/alejandro.webp",
    "v161/artwork/alta_tensione.webp",
    "v161/artwork/antitoxic.webp",
    "v161/artwork/autumns_whisper.webp",
    "v161/artwork/avalanche.webp",
    "v161/artwork/betrayal.webp",
    "v161/artwork/big_dreams_shine.webp",
    "v161/artwork/big_dreams_shine_live.webp",
    "v161/artwork/bite_of_the_night.webp",
    "v161/artwork/black_cat_bones.webp",
    "v161/artwork/boring.webp",
    "v161/artwork/brainrot.webp",
    "v161/artwork/brooklyn.webp",
    "v161/artwork/buckn_the_bain.webp",
    "v161/artwork/buio_perfetto.webp",
    "v161/artwork/cheerleader.webp",
    "v161/artwork/christmas_oratorio.webp",
    "v161/artwork/coffee_in_amsterdam.webp",
    "v161/artwork/cool_fire.webp",
    "v161/artwork/cuore_di_lupa.webp",
    "v161/artwork/dancing_on_your_grave.webp",
    "v161/artwork/date_disaster.webp",
    "v161/artwork/deep_blue.webp",
    "v161/artwork/deepdive_1.webp",
    "v161/artwork/deepdive_2.webp",
    "v161/artwork/default.webp",
    "v161/artwork/delta_blues.webp",
    "v161/artwork/digital_ghost.webp",
    "v161/artwork/disco_flashback.webp",
    "v161/artwork/disco_flashback_2.webp",
    "v161/artwork/disposable.webp",
    "v161/artwork/distortion.webp",
    "v161/artwork/domenica_in_giardino.webp",
    "v161/artwork/drunk_not_dumb.webp",
    "v161/artwork/duecento_all_ora.webp",
    "v161/artwork/dynamite.webp",
    "v161/artwork/electric_hearts.webp",
    "v161/artwork/embers_and_sparks.webp",
    "v161/artwork/esultate_gioite.webp",
    "v161/artwork/faro_nel_temporale.webp",
    "v161/artwork/fences_down.webp",
    "v161/artwork/ferro_e_canna.webp",
    "v161/artwork/fine_apnea.webp",
    "v161/artwork/fine_apnea_2.webp",
    "v161/artwork/fire_in_my_veins.webp",
    "v161/artwork/first_steps_to_stardom.webp",
    "v161/artwork/fog_of_fear.webp",
    "v161/artwork/forever.webp",
    "v161/artwork/fornello_rosso.webp",
    "v161/artwork/four_chords_later.webp",
    "v161/artwork/friday_night.webp",
    "v161/artwork/from_first_steps_to_stardom.webp",
    "v161/artwork/frost_and_friction.webp",
    "v161/artwork/frozen_heart.webp",
    "v161/artwork/fuoco_nel_legno.webp",
    "v161/artwork/fuori_dai_piedi.webp",
    "v161/artwork/fuori_dai_piedi_live.webp",
    "v161/artwork/fuori_dai_piedi_live_v6.webp",
    "v161/artwork/garage_band.webp",
    "v161/artwork/ghost_in_the_garden.webp",
    "v161/artwork/god_save_the_king.webp",
    "v161/artwork/golden_days.webp",
    "v161/artwork/good_enough.webp",
    "v161/artwork/happy_birthday_in_heaven.webp",
    "v161/artwork/haunted_haven.webp",
    "v161/artwork/heart_of_fire_and_ice.webp",
    "v161/artwork/her_first_truck.webp",
    "v161/artwork/hes_still_here.webp",
    "v161/artwork/hes_still_here_2026.webp",
    "v161/artwork/home_now.webp",
    "v161/artwork/howling_wolves.webp",
    "v161/artwork/hurricane.webp",
    "v161/artwork/hypocrites.webp",
    "v161/artwork/i_hate_you.webp",
    "v161/artwork/i_love_school.webp",
    "v161/artwork/i_scream.webp",
    "v161/artwork/i_tuoi_piccoli_disordini.webp",
    "v161/artwork/il_passo_solitario.webp",
    "v161/artwork/il_primo_rocker.webp",
    "v161/artwork/il_segreto_della_notte_santa.webp",
    "v161/artwork/insatiable.webp",
    "v161/artwork/insult_the_ones_you_love.webp",
    "v161/artwork/introverted_girl.webp",
    "v161/artwork/jet_set.webp",
    "v161/artwork/julia_and_friends.webp",
    "v161/artwork/just_a_vibe.webp",
    "v161/artwork/just_wants_to_be_loved.webp",
    "v161/artwork/l_oro_di_cartone.webp",
    "v161/artwork/l_ultimo_adesso.webp",
    "v161/artwork/la_morte_di_cenerentola.webp",
    "v161/artwork/la_sposa_del_tuono.webp",
    "v161/artwork/la_sposa_del_tuono_live.webp",
    "v161/artwork/last_exit.webp",
    "v161/artwork/left_lane_legend.webp",
    "v161/artwork/little_butterflies.webp",
    "v161/artwork/luce_rossa.webp",
    "v161/artwork/luck_for_granted.webp",
    "v161/artwork/maybe_they_knew.webp",
    "v161/artwork/mind_the_gap.webp",
    "v161/artwork/moto_rossa_di_natale.webp",
    "v161/artwork/my_foundation.webp",
    "v161/artwork/my_sweet_little_star.webp",
    "v161/artwork/natale_al_nord.jpg",
    "v161/artwork/natale_al_nord.webp",
    "v161/artwork/need_for_speed.webp",
    "v161/artwork/nessun_dorma.webp",
    "v161/artwork/nice_girl.webp",
    "v161/artwork/notte_di_silenzio_2.webp",
    "v161/artwork/nuora_selvaggia.webp",
    "v161/artwork/o_sanctissima.webp",
    "v161/artwork/one_in_a_quarter_billion.webp",
    "v161/artwork/one_pulse.webp",
    "v161/artwork/paradox_love.webp",
    "v161/artwork/password_expired.webp",
    "v161/artwork/password_expired_live.webp",
    "v161/artwork/pathetique.webp",
    "v161/artwork/peaks_of_gold.webp",
    "v161/artwork/play_it_again.webp",
    "v161/artwork/private_lake.webp",
    "v161/artwork/radio_trash.webp",
    "v161/artwork/regina_di_niente.webp",
    "v161/artwork/resti_qui.webp",
    "v161/artwork/ride_the_groove.webp",
    "v161/artwork/rocker_songwriter.webp",
    "v161/artwork/rosso_panigale.webp",
    "v161/artwork/sailing_on_open_water.webp",
    "v161/artwork/sanctified_sinner.webp",
    "v161/artwork/sanctuary_riot.webp",
    "v161/artwork/scendi_dalla_sella.webp",
    "v161/artwork/schools_out.webp",
    "v161/artwork/set_the_spirit_free.webp",
    "v161/artwork/settembre_mi_guarda.jpg",
    "v161/artwork/settembre_mi_guarda.webp",
    "v161/artwork/siblings.webp",
    "v161/artwork/skeleton_dance.webp",
    "v161/artwork/slippery_road.webp",
    "v161/artwork/social_lubricant.webp",
    "v161/artwork/soulmate.webp",
    "v161/artwork/southern_belle.webp",
    "v161/artwork/southern_heat.webp",
    "v161/artwork/southerns_eve.webp",
    "v161/artwork/spacca_il_cristallo.webp",
    "v161/artwork/spooky.webp",
    "v161/artwork/spring.webp",
    "v161/artwork/storia_di_natale_I.webp",
    "v161/artwork/storia_di_natale_II.webp",
    "v161/artwork/storm_of_the_abyss.webp",
    "v161/artwork/summers_farewell.webp",
    "v161/artwork/surfing_girl_wild_and_free.webp",
    "v161/artwork/tabby_gonzalez.webp",
    "v161/artwork/the_city_i_long_for.webp",
    "v161/artwork/the_dive.webp",
    "v161/artwork/the_hard_way.webp",
    "v161/artwork/the_hook.webp",
    "v161/artwork/the_quiet_kind.webp",
    "v161/artwork/the_rhythm_of_the_fox.webp",
    "v161/artwork/the_rhythm_of_you.webp",
    "v161/artwork/the_sharpened_bow.webp",
    "v161/artwork/the_sirens_anchor.webp",
    "v161/artwork/the_soft_return.webp",
    "v161/artwork/the_steel_winged_swan.webp",
    "v161/artwork/this_is_fine.webp",
    "v161/artwork/tide_on_stone.webp",
    "v161/artwork/toccata.webp",
    "v161/artwork/trick_or_treat.webp",
    "v161/artwork/turbine_di_natale.webp",
    "v161/artwork/un_cuore_sincero.webp",
    "v161/artwork/un_docile_arco.webp",
    "v161/artwork/un_tuffo_al_cuore.webp",
    "v161/artwork/uncaged.webp",
    "v161/artwork/upon_a_winding_trail.webp",
    "v161/artwork/venezia.webp",
    "v161/artwork/verona.webp",
    "v161/artwork/vetro_di_genova.webp",
    "v161/artwork/weekend.webp",
    "v161/artwork/whiteout.webp",
    "v161/artwork/winterstorm.webp",
    "v161/css/style 20260815_1400.css",
    "v161/css/style 20261007_1800.css",
    "v161/css/style copy.css",
    "v161/css/style.css",
    "v161/datenschutz.html",
    "v161/essays/diffusion 20261117_1941.html",
    "v161/essays/diffusion.html",
    "v161/essays/embeddings.html",
    "v161/essays/essay1.html",
    "v161/essays/gemini-code-1782138112807.html",
    "v161/essays/ssm.html",
    "v161/essays/transformers.html",
    "v161/images/Guitar-in-Dolomites.webp",
    "v161/images/Hero.webp",
    "v161/images/Hero_1.webp",
    "v161/images/Hero_1_Square.webp",
    "v161/images/Hero_2.webp",
    "v161/images/Julia-skiing-Dolomites.webp",
    "v161/images/Stage_1.webp",
    "v161/images/Stage_2.webp",
    "v161/images/Stage_3.webp",
    "v161/images/Stage_4.webp",
    "v161/images/Stage_5.webp",
    "v161/images/Stage_6.webp",
    "v161/images/Stage_7.webp",
    "v161/images/Stage_8.webp",
    "v161/images/embeddings_music.webp",
    "v161/images/embeddings_words.webp",
    "v161/images/icons/app_icon_192 copy.png",
    "v161/images/icons/app_icon_192.png",
    "v161/images/icons/app_icon_512 copy.png",
    "v161/images/icons/app_icon_512.png",
    "v161/images/julia_embeddings.webp",
    "v161/images/julia_ssm_equations.webp",
    "v161/images/password_expired_live.webp",
    "v161/images/podcasts.webp",
    "v161/images/southern_belle.webp",
    "v161/images/ssm_diagram.webp",
    "v161/images/surfing_girl_wild_and_free.webp",
    "v161/images/under_the_hood.webp",
    "v161/images/witch.webp",
    "v161/impressum.html",
    "v161/index.html",
    "v161/js/DiaryService.js",
    "v161/js/Director.js",
    "v161/js/Main 20260319_1300.js",
    "v161/js/Main.js",
    "v161/js/PickerDrum.js",
    "v161/js/Placeholder.js",
    "v161/js/Player.js",
    "v161/js/SongCollection.js",
    "v161/js/SongService.js",
    "v161/js/VersionCore.js",
    "v161/js/ffmpeg.min.js",
    "v161/js/lucide.js",
    "v161/js/tailwindcss.js",
    "v161/js/tex-mml-chtml.js",
    "v161/legal_notice.html",
    "v161/manifest.json",
    "v161/placeholder/footer.html",
    "v161/placeholder/header.html",
    "v161/privacy_policy.html"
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
