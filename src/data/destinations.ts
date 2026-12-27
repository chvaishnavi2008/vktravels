import { Destination, ScenicTheme, TravelCategory } from '../types/travel';
import pondiStreetImg from '../assets/images/pondicherry_french_quarter_1797260332526.jpg';
import pondiBeachImg from '../assets/images/pondicherry_paradise_beach_1797260331095.jpg';
import pondiAurovilleImg from '../assets/images/pondicherry_auroville_1797260332741.jpg';
import vietnamHeroImg from '../assets/images/vietnam_halong_hero_1797433250221.jpg';
import vietnamHoiAnImg from '../assets/images/vietnam_hoian_card_1797433249538.jpg';
import vietnamNinhBinhImg from '../assets/images/vietnam_ninhbinh_card_1797433251754.jpg';
import europeHeroImg from '../assets/images/europe_alps_hero_1797433249817.jpg';
import europeParisImg from '../assets/images/europe_paris_card_1797433252597.jpg';
import europeVeniceImg from '../assets/images/europe_venice_card_1797433251321.jpg';
import maldivesLagoonVillasImg from '../assets/images/maldives_lagoon_villas_1797522082344.jpg';
import maldivesSunsetDhoniImg from '../assets/images/maldives_sunset_dhoni_1797522082276.jpg';
import maldivesWaterVillaImg from '../assets/images/maldives_pdf_4n5d_day1_coconuts.jpg';
import maldivesReefFishImg from '../assets/images/maldives_pdf_5n6d_day4_twilightpool.jpg';
import malaysiaKlFountainImg from '../assets/images/malaysia_pdf_5n6d_img4.jpg';
import malaysiaKlTowersImg from '../assets/images/malaysia_pdf_3n4d_img2.jpg';
import malaysiaBatuCavesImg from '../assets/images/malaysia_pdf_4n5d_img4.jpg';
import gentingSkywayGondolaImg from '../assets/images/genting_skyway_gondola_1797522083107.jpg';
import putrajayaPinkMosqueImg from '../assets/images/putrajaya_pink_mosque_1797522082897.jpg';
import baliUluwatuSunsetImg from '../assets/images/bali_uluwatu_temple_sunset_1797526000982.jpg';
import baliTanahLotSunsetImg from '../assets/images/bali_tanah_lot_sunset_1797526002651.jpg';
import bali3n4dRiceTerracesImg from '../assets/images/bali_pdf_3n4d_rice_terraces.jpg';
import bali5n6dKelingkingBeachImg from '../assets/images/bali_pdf_5n6d_kelingking_beach.jpg';
import sgGardensSupertreesImg from '../assets/images/singapore_gardens_supertrees_1797572201896.jpg';
import sgUniversalStudiosImg from '../assets/images/singapore_universal_studios_1797572201408.jpg';
import sgJewelChangiImg from '../assets/images/singapore_jewel_changi_1797572201607.jpg';
import sgMerlionParkImg from '../assets/images/singapore_merlion_park_1797581072511.jpg';
import sgNightSafariImg from '../assets/images/singapore_night_safari_1797581071728.jpg';
import sgCableCarImg from '../assets/images/singapore_cable_car_1797581074011.jpg';
import dubai4n5dBurjKhalifaImg from '../assets/images/dubai_4n5d_burj_khalifa.jpg';
import goaBeachCoastImg from '../assets/images/goa_beach_coast_1798266824380.jpg';
import goaFortAguadaChurchImg from '../assets/images/goa_fort_aguada_church_1798266909126.jpg';
import delhiAgraTajImg from '../assets/images/delhi_agra_taj_1798266823417.jpg';
import delhiRedFortGateImg from '../assets/images/delhi_red_fort_gate_1798266908559.jpg';
import lehLadakhStupaImg from '../assets/images/leh_ladakh_pass_1798266824255.jpg';
import ladakhKhardungLaImg from '../assets/images/ladakh_khardung_la_pass_1798266911157.jpg';
import kulluManaliValleyImg from '../assets/images/kullu_manali_valley_1798266823962.jpg';
import shimlaSolangValleyImg from '../assets/images/shimla_solang_valley_1798266911584.jpg';
import kashmirDalLakeImg from '../assets/images/kashmir_dal_lake_1798266824111.jpg';
import kashmirGulmargImg from '../assets/images/kashmir_gulmarg_pahalgam_1798266909807.jpg';
import darjeelingKanchenjungaImg from '../assets/images/darjeeling_kanchenjunga_1798266824307.jpg';
import gangtokTsomgoLakeImg from '../assets/images/gangtok_tsomgo_lake_1798266911794.jpg';
import coorgCoffeeAbbeyFallsImg from '../assets/images/coorg_coffee_abbey_falls_1798267923438.jpg';
import mysorePalaceDuskImg from '../assets/images/mysore_chikmagalur_hills_1798267922178.jpg';
import chikmagalurCoffeePeaksImg from '../assets/images/chikmagalur_coffee_peaks_1798267959863.jpg';
import shirdiElloraKailasaImg from '../assets/images/shirdi_ellora_kailasa_1798267924332.jpg';
import shirdiTempleCourtyardImg from '../assets/images/shirdi_temple_courtyard_1798267958879.jpg';
import rameswaramPambanImg from '../assets/images/rameswaram_pamban_temple_1798267921182.jpg';
import kanyakumariRockImg from '../assets/images/kanyakumari_vivekananda_rock_1798267925393.jpg';
import maduraiMeenakshiImg from '../assets/images/madurai_meenakshi_gopuram_1798267959811.jpg';
import vaishnoDeviKatraImg from '../assets/images/vaishno_devi_katra_hills_1798267925649.jpg';
import amarnathValleyImg from '../assets/images/amarnath_himalayan_valley_1798267924110.jpg';
import chardhamKedarnathImg from '../assets/images/chardham_kedarnath_temple_1798267926968.jpg';
import chardhamHaridwarAartiImg from '../assets/images/chardham_haridwar_aarti_1798267958380.jpg';
import visakhapatnamHeroImg from '../assets/images/dir_visakhapatnam.webp';
import visakhapatnamKailasagiriImg from '../assets/images/visakhapatnam_kailasagiri_rk_beach.webp';
import visakhapatnamCoastalTrailsImg from '../assets/images/visakhapatnam_coastal_nature_trails.webp';
import visakhapatnamBazaarsImg from '../assets/images/visakhapatnam_artisan_bazaars.webp';
import gandikotaHeroImg from '../assets/images/dir_gandikota.webp';
import gandikotaPennarFortImg from '../assets/images/gandikota_pennar_gorge_fort.webp';
import gandikotaCulturalTrailsImg from '../assets/images/gandikota_cultural_nature_trails.webp';
import gandikotaBazaarsImg from '../assets/images/gandikota_artisan_bazaars.webp';
import vijayawadaHeroImg from '../assets/images/dir_vijayawada.webp';
import vijayawadaKanakaDurgaImg from '../assets/images/vijayawada_kanaka_durga_riverfront.webp';
import vijayawadaUndavalliImg from '../assets/images/vijayawada_undavalli_nature_trails.webp';
import vijayawadaKondapalliBazaarsImg from '../assets/images/vijayawada_kondapalli_bazaars.webp';
import destPondicherryHeroImg from '../assets/images/dest_pondicherry_hero.webp';
import destPondicherryParadiseBeachImg from '../assets/images/dest_pondicherry_paradise_beach.webp';
import destPondicherryAurovilleImg from '../assets/images/dest_pondicherry_auroville_gardens.webp';
import destPondicherryWhiteTownImg from '../assets/images/dest_pondicherry_lighthouse_memorial.webp';
import destPondicherryAshramTempleImg from '../assets/images/dest_pondicherry_temple_mahabalipuram.webp';
import destKodaikanalHeroImg from '../assets/images/dest_kodaikanal_hero.webp';
import destKodaikanalLakeCoakersImg from '../assets/images/dest_kodaikanal_lake_coakers_walk.webp';
import destKodaikanalPillarRocksImg from '../assets/images/dest_kodaikanal_pillar_rocks_dolphins_nose.webp';
import destKodaikanalSilverCascadeImg from '../assets/images/dest_kodaikanal_silver_cascade_falls.webp';
import destKodaikanalGardensKurinjiImg from '../assets/images/dest_kodaikanal_gardens_kurinji_temple.webp';
import maduraiHeroImg from '../assets/images/dir_madurai.webp';
import maduraiPrimaryLandmarksImg from '../assets/images/madurai_primary_landmarks.webp';
import maduraiCulturalTrailsImg from '../assets/images/madurai_cultural_nature_trails.webp';
import maduraiArtisanBazaarsImg from '../assets/images/madurai_artisan_bazaars.webp';
import kanyakumariHeroImg from '../assets/images/dir_kanyakumari.webp';
import kanyakumariPrimaryLandmarksImg from '../assets/images/kanyakumari_primary_landmarks.webp';
import kanyakumariCulturalTrailsImg from '../assets/images/kanyakumari_cultural_nature_trails.webp';
import kanyakumariArtisanBazaarsImg from '../assets/images/kanyakumari_artisan_bazaars.webp';
import varkalaHeroImg from '../assets/images/dir_varkala.webp';
import varkalaPrimaryLandmarksImg from '../assets/images/varkala_primary_landmarks.webp';
import destKeralaDay1FallsImg from '../assets/images/dest_kerala_day1_kochi_munnar_falls.webp';
import destKeralaDay2MunnarLakesImg from '../assets/images/dest_kerala_day2_munnar_lakes.webp';
import destKeralaDay3ThekkadySpicesImg from '../assets/images/dest_kerala_day3_thekkady_spices.webp';
import destKeralaDay4AlleppeyHouseboatImg from '../assets/images/dest_kerala_day4_alleppey_houseboat.webp';
import destKeralaDay5FortKochiImg from '../assets/images/dest_kerala_day5_fort_kochi.webp';
import hampiHeroImg from '../assets/images/dir_hampi.webp';
import hampiPrimaryLandmarksImg from '../assets/images/hampi_primary_landmarks.webp';
import hampiCulturalTrailsImg from '../assets/images/hampi_cultural_nature_trails.webp';
import hampiArtisanBazaarsImg from '../assets/images/hampi_artisan_bazaars.webp';
import mysoreHeroImg from '../assets/images/dir_mysore.webp';
import mysorePrimaryLandmarksImg from '../assets/images/mysore_primary_landmarks.webp';
import mysoreCulturalTrailsImg from '../assets/images/mysore_cultural_nature_trails.webp';
import mysoreArtisanBazaarsImg from '../assets/images/mysore_artisan_bazaars.webp';
import gokarnaHeroImg from '../assets/images/dir_gokarna.webp';
import gokarnaPrimaryLandmarksImg from '../assets/images/gokarna_primary_landmarks.webp';
import gokarnaCulturalTrailsImg from '../assets/images/gokarna_cultural_nature_trails.webp';
import gokarnaArtisanBazaarsImg from '../assets/images/gokarna_artisan_bazaars.webp';
import chikmagalurHeroImg from '../assets/images/dir_chikmagalur.webp';
import chikmagalurPrimaryLandmarksImg from '../assets/images/chikmagalur_primary_landmarks.webp';
import chikmagalurCulturalTrailsImg from '../assets/images/chikmagalur_cultural_nature_trails.webp';
import chikmagalurArtisanBazaarsImg from '../assets/images/chikmagalur_artisan_bazaars.webp';
import hyderabadHeroImg from '../assets/images/dir_hyderabad.webp';
import hyderabadPrimaryLandmarksImg from '../assets/images/hyderabad_primary_landmarks.webp';
import hyderabadCulturalTrailsImg from '../assets/images/hyderabad_cultural_nature_trails.webp';
import hyderabadArtisanBazaarsImg from '../assets/images/hyderabad_artisan_bazaars.webp';
import puriHeroImg from '../assets/images/dir_puri.webp';
import puriPrimaryLandmarksImg from '../assets/images/puri_primary_landmarks.webp';
import puriCulturalTrailsImg from '../assets/images/puri_cultural_nature_trails.webp';
import puriArtisanBazaarsImg from '../assets/images/puri_artisan_bazaars.webp';
import konarkHeroImg from '../assets/images/dir_konark.webp';
import konarkPrimaryLandmarksImg from '../assets/images/konark_primary_landmarks.webp';
import konarkCulturalTrailsImg from '../assets/images/konark_cultural_nature_trails.webp';
import konarkArtisanBazaarsImg from '../assets/images/konark_artisan_bazaars.webp';
import odishaHeroImg from '../assets/images/dir_odisha.webp';
import odishaPrimaryLandmarksImg from '../assets/images/odisha_primary_landmarks.webp';
import odishaCulturalTrailsImg from '../assets/images/odisha_cultural_nature_trails.webp';
import odishaArtisanBazaarsImg from '../assets/images/odisha_artisan_bazaars.webp';
import gujaratHeroImg from '../assets/images/dir_gujarat.webp';
import gujaratPrimaryLandmarksImg from '../assets/images/gujarat_primary_landmarks.webp';
import gujaratCulturalTrailsImg from '../assets/images/gujarat_cultural_nature_trails.webp';
import gujaratArtisanBazaarsImg from '../assets/images/gujarat_artisan_bazaars.webp';
import jaipurHeroImg from '../assets/images/dir_jaipur.webp';
import jaipurPrimaryLandmarksImg from '../assets/images/jaipur_primary_landmarks.webp';
import jaipurCulturalTrailsImg from '../assets/images/jaipur_cultural_nature_trails.webp';
import jaipurArtisanBazaarsImg from '../assets/images/jaipur_artisan_bazaars.webp';
import udaipurHeroImg from '../assets/images/dir_udaipur.webp';
import udaipurPrimaryLandmarksImg from '../assets/images/udaipur_primary_landmarks.webp';
import udaipurCulturalTrailsImg from '../assets/images/udaipur_cultural_nature_trails.webp';
import udaipurArtisanBazaarsImg from '../assets/images/udaipur_artisan_bazaars.webp';
import jaisalmerHeroImg from '../assets/images/dir_jaisalmer.webp';
import jaisalmerPrimaryLandmarksImg from '../assets/images/jaisalmer_primary_landmarks.webp';
import jaisalmerCulturalTrailsImg from '../assets/images/jaisalmer_cultural_nature_trails.webp';
import jaisalmerArtisanBazaarsImg from '../assets/images/jaisalmer_artisan_bazaars.webp';
import jodhpurHeroImg from '../assets/images/dir_jodhpur.webp';
import jodhpurPrimaryLandmarksImg from '../assets/images/jodhpur_primary_landmarks.webp';
import jodhpurCulturalTrailsImg from '../assets/images/jodhpur_cultural_nature_trails.webp';
import jodhpurArtisanBazaarsImg from '../assets/images/jodhpur_artisan_bazaars.webp';
import pushkarHeroImg from '../assets/images/dir_pushkar.webp';
import pushkarPrimaryLandmarksImg from '../assets/images/pushkar_primary_landmarks.webp';
import pushkarCulturalTrailsImg from '../assets/images/pushkar_cultural_nature_trails.webp';
import pushkarArtisanBazaarsImg from '../assets/images/pushkar_artisan_bazaars.webp';
import mumbaiHeroImg from '../assets/images/dir_mumbai.webp';
import mumbaiPrimaryLandmarksImg from '../assets/images/mumbai_primary_landmarks.webp';
import mumbaiCulturalTrailsImg from '../assets/images/mumbai_cultural_nature_trails.webp';
import mumbaiArtisanBazaarsImg from '../assets/images/mumbai_artisan_bazaars.webp';
import lonavalaHeroImg from '../assets/images/dir_lonavala.webp';
import lonavalaPrimaryLandmarksImg from '../assets/images/lonavala_primary_landmarks.webp';
import lonavalaCulturalTrailsImg from '../assets/images/lonavala_cultural_nature_trails.webp';
import lonavalaArtisanBazaarsImg from '../assets/images/lonavala_artisan_bazaars.webp';
import mahabaleshwarHeroImg from '../assets/images/dir_mahabaleshwar.webp';
import mahabaleshwarPrimaryLandmarksImg from '../assets/images/mahabaleshwar_primary_landmarks.webp';
import mahabaleshwarCulturalTrailsImg from '../assets/images/mahabaleshwar_cultural_nature_trails.webp';
import mahabaleshwarArtisanBazaarsImg from '../assets/images/mahabaleshwar_artisan_bazaars.webp';
import maharashtraHeroImg from '../assets/images/dir_maharashtra.webp';
import maharashtraPrimaryLandmarksImg from '../assets/images/maharashtra_primary_landmarks.webp';
import maharashtraCulturalTrailsImg from '../assets/images/maharashtra_cultural_nature_trails.webp';
import maharashtraArtisanBazaarsImg from '../assets/images/maharashtra_artisan_bazaars.webp';
import madhyaPradeshHeroImg from '../assets/images/dir_madhya_pradesh.webp';
import madhyaPradeshPrimaryLandmarksImg from '../assets/images/madhya_pradesh_primary_landmarks.webp';
import madhyaPradeshCulturalTrailsImg from '../assets/images/madhya_pradesh_cultural_nature_trails.webp';
import madhyaPradeshArtisanBazaarsImg from '../assets/images/madhya_pradesh_artisan_bazaars.webp';
import agraHeroImg from '../assets/images/dir_agra.webp';
import agraPrimaryLandmarksImg from '../assets/images/agra_primary_landmarks.webp';
import agraCulturalTrailsImg from '../assets/images/agra_cultural_nature_trails.webp';
import agraArtisanBazaarsImg from '../assets/images/agra_artisan_bazaars.webp';
import varanasiHeroImg from '../assets/images/dir_varanasi.webp';
import varanasiPrimaryLandmarksImg from '../assets/images/varanasi_primary_landmarks.webp';
import varanasiCulturalTrailsImg from '../assets/images/varanasi_cultural_nature_trails.webp';
import varanasiArtisanBazaarsImg from '../assets/images/varanasi_artisan_bazaars.webp';
import manaliHeroImg from '../assets/images/dir_manali.webp';
import manaliPrimaryLandmarksImg from '../assets/images/manali_primary_landmarks.webp';
import manaliCulturalTrailsImg from '../assets/images/manali_cultural_nature_trails.webp';
import manaliArtisanBazaarsImg from '../assets/images/manali_artisan_bazaars.webp';
import shimlaHeroImg from '../assets/images/dir_shimla.webp';
import shimlaPrimaryLandmarksImg from '../assets/images/shimla_primary_landmarks.webp';
import shimlaCulturalTrailsImg from '../assets/images/shimla_cultural_nature_trails.webp';
import shimlaArtisanBazaarsImg from '../assets/images/shimla_artisan_bazaars.webp';
import dharamshalaHeroImg from '../assets/images/dir_dharamshala.webp';
import dharamshalaPrimaryLandmarksImg from '../assets/images/dharamshala_primary_landmarks.webp';
import dharamshalaCulturalTrailsImg from '../assets/images/dharamshala_cultural_nature_trails.webp';
import dharamshalaArtisanBazaarsImg from '../assets/images/dharamshala_artisan_bazaars.webp';
import spitiHeroImg from '../assets/images/dir_spiti.webp';
import spitiPrimaryLandmarksImg from '../assets/images/spiti_primary_landmarks.webp';
import spitiCulturalTrailsImg from '../assets/images/spiti_cultural_nature_trails.webp';
import spitiArtisanBazaarsImg from '../assets/images/spiti_artisan_bazaars.webp';
import kasolHeroImg from '../assets/images/dir_kasol.webp';
import kasolPrimaryLandmarksImg from '../assets/images/kasol_primary_landmarks.webp';
import kasolCulturalTrailsImg from '../assets/images/kasol_cultural_nature_trails.webp';
import kasolArtisanBazaarsImg from '../assets/images/kasol_artisan_bazaars.webp';
import rishikeshHeroImg from '../assets/images/dir_rishikesh.webp';
import rishikeshPrimaryLandmarksImg from '../assets/images/rishikesh_primary_landmarks.webp';
import rishikeshCulturalTrailsImg from '../assets/images/rishikesh_cultural_nature_trails.webp';
import rishikeshArtisanBazaarsImg from '../assets/images/rishikesh_artisan_bazaars.webp';
import mussoorieHeroImg from '../assets/images/dir_mussoorie.webp';
import mussooriePrimaryLandmarksImg from '../assets/images/mussoorie_primary_landmarks.webp';
import mussoorieCulturalTrailsImg from '../assets/images/mussoorie_cultural_nature_trails.webp';
import mussoorieArtisanBazaarsImg from '../assets/images/mussoorie_artisan_bazaars.webp';
import nainitalHeroImg from '../assets/images/dir_nainital.webp';
import nainitalPrimaryLandmarksImg from '../assets/images/nainital_primary_landmarks.webp';
import nainitalCulturalTrailsImg from '../assets/images/nainital_cultural_nature_trails.webp';
import nainitalArtisanBazaarsImg from '../assets/images/nainital_artisan_bazaars.webp';
import auliHeroImg from '../assets/images/dir_auli.webp';
import auliPrimaryLandmarksImg from '../assets/images/auli_primary_landmarks.webp';
import auliCulturalTrailsImg from '../assets/images/auli_cultural_nature_trails.webp';
import auliArtisanBazaarsImg from '../assets/images/auli_artisan_bazaars.webp';
import kedarnathHeroImg from '../assets/images/dir_kedarnath.webp';
import kedarnathPrimaryLandmarksImg from '../assets/images/kedarnath_primary_landmarks.webp';
import kedarnathCulturalTrailsImg from '../assets/images/kedarnath_cultural_nature_trails.webp';
import kedarnathArtisanBazaarsImg from '../assets/images/kedarnath_artisan_bazaars.webp';
import srinagarHeroImg from '../assets/images/dir_srinagar.webp';
import srinagarPrimaryLandmarksImg from '../assets/images/srinagar_primary_landmarks.webp';
import srinagarCulturalTrailsImg from '../assets/images/srinagar_cultural_nature_trails.webp';
import srinagarArtisanBazaarsImg from '../assets/images/srinagar_artisan_bazaars.webp';
import gulmargHeroImg from '../assets/images/dir_gulmarg.webp';
import gulmargPrimaryLandmarksImg from '../assets/images/gulmarg_primary_landmarks.webp';
import gulmargCulturalTrailsImg from '../assets/images/gulmarg_cultural_nature_trails.webp';
import gulmargArtisanBazaarsImg from '../assets/images/gulmarg_artisan_bazaars.webp';
import pahalgamHeroImg from '../assets/images/dir_pahalgam.webp';
import pahalgamPrimaryLandmarksImg from '../assets/images/pahalgam_primary_landmarks.webp';
import pahalgamCulturalTrailsImg from '../assets/images/pahalgam_cultural_nature_trails.webp';
import pahalgamArtisanBazaarsImg from '../assets/images/pahalgam_artisan_bazaars.webp';
import sonamargHeroImg from '../assets/images/dir_sonamarg.webp';
import sonamargPrimaryLandmarksImg from '../assets/images/sonamarg_primary_landmarks.webp';
import sonamargCulturalTrailsImg from '../assets/images/sonamarg_cultural_nature_trails.webp';
import sonamargArtisanBazaarsImg from '../assets/images/sonamarg_artisan_bazaars.webp';
import lehHeroImg from '../assets/images/dir_leh.webp';
import lehPrimaryLandmarksImg from '../assets/images/leh_primary_landmarks.webp';
import lehCulturalTrailsImg from '../assets/images/leh_cultural_nature_trails.webp';
import lehArtisanBazaarsImg from '../assets/images/leh_artisan_bazaars.webp';
import nubraValleyHeroImg from '../assets/images/dir_nubra_valley.webp';
import nubraValleyPrimaryLandmarksImg from '../assets/images/nubra_valley_primary_landmarks.webp';
import nubraValleyCulturalTrailsImg from '../assets/images/nubra_valley_cultural_nature_trails.webp';
import nubraValleyArtisanBazaarsImg from '../assets/images/nubra_valley_artisan_bazaars.webp';
import pangongLakeHeroImg from '../assets/images/dir_pangong_lake.webp';
import pangongLakePrimaryLandmarksImg from '../assets/images/pangong_lake_primary_landmarks.webp';
import pangongLakeCulturalTrailsImg from '../assets/images/pangong_lake_cultural_nature_trails.webp';
import pangongLakeArtisanBazaarsImg from '../assets/images/pangong_lake_artisan_bazaars.webp';
import tsoMoririHeroImg from '../assets/images/dir_tso_moriri.webp';
import tsoMoririPrimaryLandmarksImg from '../assets/images/tso_moriri_primary_landmarks.webp';
import tsoMoririCulturalTrailsImg from '../assets/images/tso_moriri_cultural_nature_trails.webp';
import tsoMoririArtisanBazaarsImg from '../assets/images/tso_moriri_artisan_bazaars.webp';
import shillongHeroImg from '../assets/images/dir_shillong.webp';
import shillongPrimaryLandmarksImg from '../assets/images/shillong_primary_landmarks.webp';
import shillongCulturalTrailsImg from '../assets/images/shillong_cultural_nature_trails.webp';
import shillongArtisanBazaarsImg from '../assets/images/shillong_artisan_bazaars.webp';
import cherrapunjiHeroImg from '../assets/images/dir_cherrapunji.webp';
import cherrapunjiPrimaryLandmarksImg from '../assets/images/cherrapunji_primary_landmarks.webp';
import cherrapunjiCulturalTrailsImg from '../assets/images/cherrapunji_cultural_nature_trails.webp';
import cherrapunjiArtisanBazaarsImg from '../assets/images/cherrapunji_artisan_bazaars.webp';
import dawkiHeroImg from '../assets/images/dir_dawki.webp';
import dawkiPrimaryLandmarksImg from '../assets/images/dawki_primary_landmarks.webp';
import dawkiCulturalTrailsImg from '../assets/images/dawki_cultural_nature_trails.webp';
import dawkiArtisanBazaarsImg from '../assets/images/dawki_artisan_bazaars.webp';
import mawlynnongHeroImg from '../assets/images/dir_mawlynnong.webp';
import mawlynnongPrimaryLandmarksImg from '../assets/images/mawlynnong_primary_landmarks.webp';
import mawlynnongCulturalTrailsImg from '../assets/images/mawlynnong_cultural_nature_trails.webp';
import mawlynnongArtisanBazaarsImg from '../assets/images/mawlynnong_artisan_bazaars.webp';
import bagaHeroImg from '../assets/images/dir_baga.webp';
import bagaPrimaryLandmarksImg from '../assets/images/baga_primary_landmarks.webp';
import bagaCulturalTrailsImg from '../assets/images/baga_cultural_nature_trails.webp';
import bagaArtisanBazaarsImg from '../assets/images/baga_artisan_bazaars.webp';
import palolemHeroImg from '../assets/images/dir_palolem.webp';
import palolemPrimaryLandmarksImg from '../assets/images/palolem_primary_landmarks.webp';
import palolemCulturalTrailsImg from '../assets/images/palolem_cultural_nature_trails.webp';
import palolemArtisanBazaarsImg from '../assets/images/palolem_artisan_bazaars.webp';
import panajiHeroImg from '../assets/images/dir_panaji.webp';
import panajiPrimaryLandmarksImg from '../assets/images/panaji_primary_landmarks.webp';
import panajiCulturalTrailsImg from '../assets/images/panaji_cultural_nature_trails.webp';
import panajiArtisanBazaarsImg from '../assets/images/panaji_artisan_bazaars.webp';
import dudhsagarFallsHeroImg from '../assets/images/dir_dudhsagar_falls.webp';
import dudhsagarFallsPrimaryLandmarksImg from '../assets/images/dudhsagar_falls_primary_landmarks.webp';
import dudhsagarFallsCulturalTrailsImg from '../assets/images/dudhsagar_falls_cultural_nature_trails.webp';
import dudhsagarFallsArtisanBazaarsImg from '../assets/images/dudhsagar_falls_artisan_bazaars.webp';
import delhiHeroImg from '../assets/images/dir_delhi.webp';
import delhiPrimaryLandmarksImg from '../assets/images/delhi_primary_landmarks.webp';
import delhiCulturalTrailsImg from '../assets/images/delhi_cultural_nature_trails.webp';
import delhiArtisanBazaarsImg from '../assets/images/delhi_artisan_bazaars.webp';
import sikkimHeroImg from '../assets/images/dir_sikkim.webp';
import sikkimPrimaryLandmarksImg from '../assets/images/sikkim_primary_landmarks.webp';
import sikkimCulturalTrailsImg from '../assets/images/sikkim_cultural_nature_trails.webp';
import sikkimArtisanBazaarsImg from '../assets/images/sikkim_artisan_bazaars.webp';
import arunachalPradeshHeroImg from '../assets/images/dir_arunachal_pradesh.webp';
import arunachalPradeshPrimaryLandmarksImg from '../assets/images/arunachal_pradesh_primary_landmarks.webp';
import arunachalPradeshCulturalTrailsImg from '../assets/images/arunachal_pradesh_cultural_nature_trails.webp';
import arunachalPradeshArtisanBazaarsImg from '../assets/images/arunachal_pradesh_artisan_bazaars.webp';
import assamHeroImg from '../assets/images/dir_assam.webp';
import assamPrimaryLandmarksImg from '../assets/images/assam_primary_landmarks.webp';
import assamCulturalTrailsImg from '../assets/images/assam_cultural_nature_trails.webp';
import assamArtisanBazaarsImg from '../assets/images/assam_artisan_bazaars.webp';
import westBengalHeroImg from '../assets/images/dir_west_bengal.webp';
import westBengalPrimaryLandmarksImg from '../assets/images/west_bengal_primary_landmarks.webp';
import westBengalCulturalTrailsImg from '../assets/images/west_bengal_cultural_nature_trails.webp';
import westBengalArtisanBazaarsImg from '../assets/images/west_bengal_artisan_bazaars.webp';

const nepalDestinationHeroImg = '/assets/aistudio/image_86dc46e2.png';
const nepalPashupatinathImg = '/assets/aistudio/image_dc8cd2e8.png';
const nepalPokharaPhewaLakeImg = '/assets/aistudio/image_6c250586.png';
const nepalDurbarSquareImg = '/assets/aistudio/image_8d21a2b4.png';
const nepalSwayambhunathImg = '/assets/aistudio/image_0b2911a5.png';
const nepalChitwanImg = '/assets/aistudio/image_962cd27c.png';
const srilankaDestinationHeroImg = '/assets/aistudio/image_d3ec8120.png';
const srilankaSigiriyaRockImg = '/assets/aistudio/image_668d5d43.png';
const srilankaKandyToothImg = '/assets/aistudio/image_98e2890e.png';
const srilankaNuwaraEliyaImg = '/assets/aistudio/image_bc6c238d.png';
const srilankaBentotaImg = '/assets/aistudio/image_62892520.png';

export interface StateDirectoryGroup {
  state: string;
  region: 'South India' | 'West & Central India' | 'North & Himalayas' | 'East & North-East India' | 'Islands';
  summary: string;
  destinations: {
    name: string;
    slug: string;
    highlight: string;
    categories: TravelCategory[];
    theme: ScenicTheme;
    heroImage?: string;
    attractionImages?: [string, string?, string?];
  }[];
}

export const DOMESTIC_STATE_DIRECTORY: StateDirectoryGroup[] = [
  {
    state: 'Andhra Pradesh',
    region: 'South India',
    summary: 'Sacred temple hills, Eastern Ghats coffee valleys, dramatic river canyons, and Bay of Bengal coastline.',
    destinations: [
      { name: 'Tirupati', slug: 'tirupati', highlight: 'Sacred Venkateswara temple & Tirumala hills', categories: ['Temple Tours', 'Family Holidays', 'Weekend Getaways'], theme: 'temple-gopuram' },
      { name: 'Araku Valley', slug: 'araku-valley', highlight: 'Misty coffee estates, Borra Caves & tribal heritage', categories: ['Hill Stations', 'Family Holidays', 'Weekend Getaways'], theme: 'eastern-ghats' },
      {
        name: 'Visakhapatnam',
        slug: 'visakhapatnam',
        highlight: 'Kailasagiri ridge, RK Beach & coastal drives',
        categories: ['Beach Holidays', 'Family Holidays', 'Weekend Getaways'],
        theme: 'coastal-palm',
        heroImage: visakhapatnamHeroImg,
        attractionImages: [
          visakhapatnamKailasagiriImg,
          visakhapatnamCoastalTrailsImg,
          visakhapatnamBazaarsImg,
        ],
      },
      {
        name: 'Gandikota',
        slug: 'gandikota',
        highlight: 'Pennar river gorge & red sandstone fort',
        categories: ['Adventure', 'Cultural Experiences', 'Weekend Getaways'],
        theme: 'heritage-ruins',
        heroImage: gandikotaHeroImg,
        attractionImages: [
          gandikotaPennarFortImg,
          gandikotaCulturalTrailsImg,
          gandikotaBazaarsImg,
        ],
      },
      {
        name: 'Vijayawada',
        slug: 'vijayawada',
        highlight: 'Kanaka Durga temple & Krishna riverfront',
        categories: ['Temple Tours', 'Cultural Experiences'],
        theme: 'temple-gopuram',
        heroImage: vijayawadaHeroImg,
        attractionImages: [
          vijayawadaKanakaDurgaImg,
          vijayawadaUndavalliImg,
          vijayawadaKondapalliBazaarsImg,
        ],
      },
    ],
  },
  {
    state: 'Tamil Nadu',
    region: 'South India',
    summary: 'Misty Nilgiri hill retreats, Chola and Pandya temple architecture, and meeting points of three seas.',
    destinations: [
      { name: 'Ooty', slug: 'ooty', highlight: 'Nilgiri Mountain Railway, botanical gardens & Doddabetta', categories: ['Hill Stations', 'Family Holidays', 'Honeymoon'], theme: 'tea-gardens' },
      { name: 'Kodaikanal', slug: 'kodaikanal', highlight: 'Star-shaped lake, pine forests & Coaker’s Walk', categories: ['Hill Stations', 'Honeymoon', 'Weekend Getaways'], theme: 'eastern-ghats' },
      { name: 'Rameswaram', slug: 'rameswaram', highlight: 'Ramanathaswamy temple corridors & Pamban sea bridge', categories: ['Temple Tours', 'Family Holidays'], theme: 'temple-gopuram' },
      {
        name: 'Madurai',
        slug: 'madurai',
        highlight: 'Meenakshi Amman gopurams & living Pandyan heritage',
        categories: ['Temple Tours', 'Cultural Experiences'],
        theme: 'temple-gopuram',
        heroImage: maduraiHeroImg,
        attractionImages: [
          maduraiPrimaryLandmarksImg,
          maduraiCulturalTrailsImg,
          maduraiArtisanBazaarsImg,
        ],
      },
      {
        name: 'Kanyakumari',
        slug: 'kanyakumari',
        highlight: 'Confluence sunrise, Vivekananda Rock & coastal cliffs',
        categories: ['Cultural Experiences', 'Family Holidays'],
        theme: 'coastal-palm',
        heroImage: kanyakumariHeroImg,
        attractionImages: [
          kanyakumariPrimaryLandmarksImg,
          kanyakumariCulturalTrailsImg,
          kanyakumariArtisanBazaarsImg,
        ],
      },
      {
        name: 'Pondicherry',
        slug: 'pondicherry',
        highlight: 'French colonial White Town, Paradise Beach & Auroville',
        categories: ['Beach Holidays', 'Cultural Experiences', 'Weekend Getaways'],
        theme: 'coastal-palm',
        heroImage: pondiStreetImg,
        attractionImages: [
          pondiStreetImg,
          pondiBeachImg,
          pondiAurovilleImg,
        ],
      },
    ],
  },
  {
    state: 'Kerala',
    region: 'South India',
    summary: 'Tranquil emerald backwaters, spice-scented Western Ghats tea slopes, and palm-fringed Arabian Sea cliffs.',
    destinations: [
      {
        name: 'Munnar',
        slug: 'munnar',
        highlight: 'High-altitude tea estates & Eravikulam rolling meadows',
        categories: ['Hill Stations', 'Honeymoon', 'Family Holidays'],
        theme: 'tea-gardens',
        heroImage: '/assets/aistudio/image_3b7cf134.png',
        attractionImages: [
          '/assets/aistudio/image_669e0537.png',
          '/assets/aistudio/image_2830d9ca.png',
          '/assets/aistudio/image_82c8eb7a.png',
        ],
      },
      {
        name: 'Alleppey',
        slug: 'alleppey',
        highlight: 'Traditional houseboat cruises on Vembanad canals',
        categories: ['Honeymoon', 'Family Holidays', 'Cruise Holidays'],
        theme: 'coastal-palm',
        heroImage: '/assets/aistudio/image_e3223e92.png',
        attractionImages: [
          '/assets/aistudio/image_0d640b58.png',
          '/assets/aistudio/image_2830d9ca.png',
          '/assets/aistudio/image_82c8eb7a.png',
        ],
      },
      {
        name: 'Wayanad',
        slug: 'wayanad',
        highlight: 'Chembra peaks, Edakkal caves & spice plantations',
        categories: ['Hill Stations', 'Adventure', 'Weekend Getaways'],
        theme: 'waterfall-mist',
        heroImage: '/assets/aistudio/image_ca28fb4f.png',
        attractionImages: [
          '/assets/aistudio/image_43544384.png',
          '/assets/aistudio/image_2830d9ca.png',
          '/assets/aistudio/image_82c8eb7a.png',
        ],
      },
      {
        name: 'Kochi',
        slug: 'kochi',
        highlight: 'Fort Kochi Chinese fishing nets & maritime heritage',
        categories: ['Cultural Experiences', 'Family Holidays'],
        theme: 'coastal-palm',
        heroImage: '/assets/aistudio/image_288ccab3.png',
        attractionImages: [
          '/assets/aistudio/image_20383ee3.png',
          '/assets/aistudio/image_2830d9ca.png',
          '/assets/aistudio/image_82c8eb7a.png',
        ],
      },
      {
        name: 'Varkala',
        slug: 'varkala',
        highlight: 'Red laterite sea cliffs & tranquil Arabian beaches',
        categories: ['Beach Holidays', 'Honeymoon'],
        theme: 'island-cliff',
        heroImage: varkalaHeroImg,
        attractionImages: [
          varkalaPrimaryLandmarksImg,
          '/assets/aistudio/image_2830d9ca.png',
          '/assets/aistudio/image_82c8eb7a.png',
        ],
      },
    ],
  },
  {
    state: 'Karnataka',
    region: 'South India',
    summary: 'Misty coffee highlands, Vijayanagara stone ruins, royal Mysore palaces, and unhurried Konkan shores.',
    destinations: [
      { name: 'Coorg', slug: 'coorg', highlight: 'Kodava coffee estates, Abbey Falls & misty valleys', categories: ['Hill Stations', 'Weekend Getaways', 'Honeymoon'], theme: 'tea-gardens' },
      {
        name: 'Hampi',
        slug: 'hampi',
        highlight: 'UNESCO Vijayanagara boulder ruins & Tungabhadra river',
        categories: ['Cultural Experiences', 'Adventure'],
        theme: 'heritage-ruins',
        heroImage: hampiHeroImg,
        attractionImages: [
          hampiPrimaryLandmarksImg,
          hampiCulturalTrailsImg,
          hampiArtisanBazaarsImg,
        ],
      },
      {
        name: 'Mysore',
        slug: 'mysore',
        highlight: 'Wodeyar palace architecture & Chamundi hill views',
        categories: ['Family Holidays', 'Cultural Experiences'],
        theme: 'heritage-ruins',
        heroImage: mysoreHeroImg,
        attractionImages: [
          mysorePrimaryLandmarksImg,
          mysoreCulturalTrailsImg,
          mysoreArtisanBazaarsImg,
        ],
      },
      {
        name: 'Gokarna',
        slug: 'gokarna',
        highlight: 'Crescent coastal coves & ancient Mahabaleshwar shrine',
        categories: ['Beach Holidays', 'Adventure'],
        theme: 'coastal-palm',
        heroImage: gokarnaHeroImg,
        attractionImages: [
          gokarnaPrimaryLandmarksImg,
          gokarnaCulturalTrailsImg,
          gokarnaArtisanBazaarsImg,
        ],
      },
      {
        name: 'Chikmagalur',
        slug: 'chikmagalur',
        highlight: 'Mullayanagiri ridge & heritage coffee trails',
        categories: ['Hill Stations', 'Weekend Getaways'],
        theme: 'eastern-ghats',
        heroImage: chikmagalurHeroImg,
        attractionImages: [
          chikmagalurPrimaryLandmarksImg,
          chikmagalurCulturalTrailsImg,
          chikmagalurArtisanBazaarsImg,
        ],
      },
    ],
  },
  {
    state: 'Goa',
    region: 'West & Central India',
    summary: 'Golden coastline, Latin Quarter architecture, spice plantations, and forested Western Ghats waterfalls.',
    destinations: [
      {
        name: 'Baga',
        slug: 'baga',
        highlight: 'Lively North Goa coastline & waterfront promenades',
        categories: ['Beach Holidays', 'Weekend Getaways'],
        theme: 'coastal-palm',
        heroImage: bagaHeroImg,
        attractionImages: [
          bagaPrimaryLandmarksImg,
          bagaCulturalTrailsImg,
          bagaArtisanBazaarsImg,
        ],
      },
      {
        name: 'Palolem',
        slug: 'palolem',
        highlight: 'Calm crescent South Goa bay & palm shores',
        categories: ['Beach Holidays', 'Honeymoon'],
        theme: 'tropical-lagoon',
        heroImage: palolemHeroImg,
        attractionImages: [
          palolemPrimaryLandmarksImg,
          palolemCulturalTrailsImg,
          palolemArtisanBazaarsImg,
        ],
      },
      {
        name: 'Panaji',
        slug: 'panaji',
        highlight: 'Fontainhas Latin Quarter & Mandovi riverfront',
        categories: ['Cultural Experiences', 'Family Holidays'],
        theme: 'heritage-ruins',
        heroImage: panajiHeroImg,
        attractionImages: [
          panajiPrimaryLandmarksImg,
          panajiCulturalTrailsImg,
          panajiArtisanBazaarsImg,
        ],
      },
      {
        name: 'Dudhsagar Falls',
        slug: 'dudhsagar-falls',
        highlight: 'Four-tiered rainforest cascade on the Goa–Karnataka border',
        categories: ['Adventure', 'Weekend Getaways'],
        theme: 'waterfall-mist',
        heroImage: dudhsagarFallsHeroImg,
        attractionImages: [
          dudhsagarFallsPrimaryLandmarksImg,
          dudhsagarFallsCulturalTrailsImg,
          dudhsagarFallsArtisanBazaarsImg,
        ],
      },
    ],
  },
  {
    state: 'Rajasthan',
    region: 'North & Himalayas',
    summary: 'Sandstone hill forts, mirror-still Udaipur lakes, Thar golden dunes, and royal Rajputana hospitality.',
    destinations: [
      {
        name: 'Jaipur',
        slug: 'jaipur',
        highlight: 'Amber Fort, Hawa Mahal & pink sandstone bazaars',
        categories: ['Cultural Experiences', 'Family Holidays'],
        theme: 'desert-palace',
        heroImage: jaipurHeroImg,
        attractionImages: [
          jaipurPrimaryLandmarksImg,
          jaipurCulturalTrailsImg,
          jaipurArtisanBazaarsImg,
        ],
      },
      {
        name: 'Udaipur',
        slug: 'udaipur',
        highlight: 'Lake Pichola palaces & Aravalli twilight vistas',
        categories: ['Honeymoon', 'Cultural Experiences', 'Family Holidays'],
        theme: 'desert-palace',
        heroImage: udaipurHeroImg,
        attractionImages: [
          udaipurPrimaryLandmarksImg,
          udaipurCulturalTrailsImg,
          udaipurArtisanBazaarsImg,
        ],
      },
      {
        name: 'Jaisalmer',
        slug: 'jaisalmer',
        highlight: 'Golden living fort & Sam desert dune horizons',
        categories: ['Adventure', 'Cultural Experiences'],
        theme: 'desert-palace',
        heroImage: jaisalmerHeroImg,
        attractionImages: [
          jaisalmerPrimaryLandmarksImg,
          jaisalmerCulturalTrailsImg,
          jaisalmerArtisanBazaarsImg,
        ],
      },
      {
        name: 'Jodhpur',
        slug: 'jodhpur',
        highlight: 'Mehrangarh citadel above blue-washed lanes',
        categories: ['Cultural Experiences', 'Family Holidays'],
        theme: 'desert-palace',
        heroImage: jodhpurHeroImg,
        attractionImages: [
          jodhpurPrimaryLandmarksImg,
          jodhpurCulturalTrailsImg,
          jodhpurArtisanBazaarsImg,
        ],
      },
      {
        name: 'Pushkar',
        slug: 'pushkar',
        highlight: 'Sacred lake ghats & Aravalli valley calm',
        categories: ['Temple Tours', 'Cultural Experiences'],
        theme: 'temple-gopuram',
        heroImage: pushkarHeroImg,
        attractionImages: [
          pushkarPrimaryLandmarksImg,
          pushkarCulturalTrailsImg,
          pushkarArtisanBazaarsImg,
        ],
      },
    ],
  },
  {
    state: 'Himachal Pradesh',
    region: 'North & Himalayas',
    summary: 'Deodar pine valleys, high Himalayan passes, colonial ridge walks, and cold-desert monasteries.',
    destinations: [
      {
        name: 'Manali',
        slug: 'manali',
        highlight: 'Solang valley snow peaks, pine trails & Beas river',
        categories: ['Hill Stations', 'Honeymoon', 'Adventure'],
        theme: 'himalayan-peaks',
        heroImage: manaliHeroImg,
        attractionImages: [
          manaliPrimaryLandmarksImg,
          manaliCulturalTrailsImg,
          manaliArtisanBazaarsImg,
        ],
      },
      {
        name: 'Shimla',
        slug: 'shimla',
        highlight: 'Heritage Mall Road, Kufri pines & mountain railway',
        categories: ['Hill Stations', 'Family Holidays'],
        theme: 'himalayan-peaks',
        heroImage: shimlaHeroImg,
        attractionImages: [
          shimlaPrimaryLandmarksImg,
          shimlaCulturalTrailsImg,
          shimlaArtisanBazaarsImg,
        ],
      },
      {
        name: 'Dharamshala',
        slug: 'dharamshala',
        highlight: 'Dhauladhar snow backdrop & serene monastery hills',
        categories: ['Hill Stations', 'Cultural Experiences'],
        theme: 'himalayan-peaks',
        heroImage: dharamshalaHeroImg,
        attractionImages: [
          dharamshalaPrimaryLandmarksImg,
          dharamshalaCulturalTrailsImg,
          dharamshalaArtisanBazaarsImg,
        ],
      },
      {
        name: 'Spiti',
        slug: 'spiti',
        highlight: 'High-altitude Ki Monastery & stark mountain passes',
        categories: ['Adventure', 'Cultural Experiences'],
        theme: 'himalayan-peaks',
        heroImage: spitiHeroImg,
        attractionImages: [
          spitiPrimaryLandmarksImg,
          spitiCulturalTrailsImg,
          spitiArtisanBazaarsImg,
        ],
      },
      {
        name: 'Kasol',
        slug: 'kasol',
        highlight: 'Parvati river cedar forests & alpine village trails',
        categories: ['Adventure', 'Hill Stations'],
        theme: 'alpine-lake',
        heroImage: kasolHeroImg,
        attractionImages: [
          kasolPrimaryLandmarksImg,
          kasolCulturalTrailsImg,
          kasolArtisanBazaarsImg,
        ],
      },
    ],
  },
  {
    state: 'Uttarakhand',
    region: 'North & Himalayas',
    summary: 'Sacred Himalayan river confluences, emerald mountain lakes, oak ridges, and high-altitude shrines.',
    destinations: [
      {
        name: 'Rishikesh',
        slug: 'rishikesh',
        highlight: 'Ganga aarti ghats, suspension bridges & foothills',
        categories: ['Temple Tours', 'Adventure'],
        theme: 'alpine-lake',
        heroImage: rishikeshHeroImg,
        attractionImages: [
          rishikeshPrimaryLandmarksImg,
          rishikeshCulturalTrailsImg,
          rishikeshArtisanBazaarsImg,
        ],
      },
      {
        name: 'Mussoorie',
        slug: 'mussoorie',
        highlight: 'Camel’s Back ridge & Kempty valley panoramas',
        categories: ['Hill Stations', 'Family Holidays'],
        theme: 'himalayan-peaks',
        heroImage: mussoorieHeroImg,
        attractionImages: [
          mussooriePrimaryLandmarksImg,
          mussoorieCulturalTrailsImg,
          mussoorieArtisanBazaarsImg,
        ],
      },
      {
        name: 'Nainital',
        slug: 'nainital',
        highlight: 'Emerald Naini Lake & Kumaon oak peaks',
        categories: ['Hill Stations', 'Family Holidays', 'Honeymoon'],
        theme: 'alpine-lake',
        heroImage: nainitalHeroImg,
        attractionImages: [
          nainitalPrimaryLandmarksImg,
          nainitalCulturalTrailsImg,
          nainitalArtisanBazaarsImg,
        ],
      },
      {
        name: 'Auli',
        slug: 'auli',
        highlight: 'Nanda Devi alpine meadows & Himalayan cableway',
        categories: ['Adventure', 'Hill Stations'],
        theme: 'himalayan-peaks',
        heroImage: auliHeroImg,
        attractionImages: [
          auliPrimaryLandmarksImg,
          auliCulturalTrailsImg,
          auliArtisanBazaarsImg,
        ],
      },
      {
        name: 'Kedarnath',
        slug: 'kedarnath',
        highlight: 'Sacred Garhwal stone shrine amid glacial peaks',
        categories: ['Temple Tours', 'Adventure'],
        theme: 'temple-gopuram',
        heroImage: kedarnathHeroImg,
        attractionImages: [
          kedarnathPrimaryLandmarksImg,
          kedarnathCulturalTrailsImg,
          kedarnathArtisanBazaarsImg,
        ],
      },
    ],
  },
  {
    state: 'Jammu & Kashmir',
    region: 'North & Himalayas',
    summary: 'Shikara-dotted alpine lakes, wildflower meadows, saffron valleys, and snow-dusted Pir Panjal peaks.',
    destinations: [
      {
        name: 'Srinagar',
        slug: 'srinagar',
        highlight: 'Dal Lake houseboats, Mughal gardens & Chinar avenues',
        categories: ['Honeymoon', 'Family Holidays'],
        theme: 'alpine-lake',
        heroImage: srinagarHeroImg,
        attractionImages: [
          srinagarPrimaryLandmarksImg,
          srinagarCulturalTrailsImg,
          srinagarArtisanBazaarsImg,
        ],
      },
      {
        name: 'Gulmarg',
        slug: 'gulmarg',
        highlight: 'High-altitude gondola rides & alpine meadows',
        categories: ['Hill Stations', 'Adventure', 'Honeymoon'],
        theme: 'himalayan-peaks',
        heroImage: gulmargHeroImg,
        attractionImages: [
          gulmargPrimaryLandmarksImg,
          gulmargCulturalTrailsImg,
          gulmargArtisanBazaarsImg,
        ],
      },
      {
        name: 'Pahalgam',
        slug: 'pahalgam',
        highlight: 'Lidder river valley & pine-carpeted Betaab trail',
        categories: ['Family Holidays', 'Hill Stations'],
        theme: 'alpine-lake',
        heroImage: pahalgamHeroImg,
        attractionImages: [
          pahalgamPrimaryLandmarksImg,
          pahalgamCulturalTrailsImg,
          pahalgamArtisanBazaarsImg,
        ],
      },
      {
        name: 'Sonamarg',
        slug: 'sonamarg',
        highlight: 'Golden meadow valleys & Thajiwas glacier vistas',
        categories: ['Adventure', 'Hill Stations'],
        theme: 'himalayan-peaks',
        heroImage: sonamargHeroImg,
        attractionImages: [
          sonamargPrimaryLandmarksImg,
          sonamargCulturalTrailsImg,
          sonamargArtisanBazaarsImg,
        ],
      },
    ],
  },
  {
    state: 'Ladakh',
    region: 'North & Himalayas',
    summary: 'Trans-Himalayan cobalt lakes, ancient cliffside gompas, and dramatic high-altitude desert valleys.',
    destinations: [
      {
        name: 'Leh',
        slug: 'leh',
        highlight: 'Shanti Stupa, Leh Palace & Indus valley vistas',
        categories: ['Adventure', 'Cultural Experiences'],
        theme: 'himalayan-peaks',
        heroImage: lehHeroImg,
        attractionImages: [
          lehPrimaryLandmarksImg,
          lehCulturalTrailsImg,
          lehArtisanBazaarsImg,
        ],
      },
      {
        name: 'Nubra Valley',
        slug: 'nubra-valley',
        highlight: 'Khardung La crossing, Diskit & silver sand dunes',
        categories: ['Adventure'],
        theme: 'himalayan-peaks',
        heroImage: nubraValleyHeroImg,
        attractionImages: [
          nubraValleyPrimaryLandmarksImg,
          nubraValleyCulturalTrailsImg,
          nubraValleyArtisanBazaarsImg,
        ],
      },
      {
        name: 'Pangong Lake',
        slug: 'pangong-lake',
        highlight: 'Changing cobalt waters across high Changthang peaks',
        categories: ['Adventure', 'Honeymoon'],
        theme: 'alpine-lake',
        heroImage: pangongLakeHeroImg,
        attractionImages: [
          pangongLakePrimaryLandmarksImg,
          pangongLakeCulturalTrailsImg,
          pangongLakeArtisanBazaarsImg,
        ],
      },
      {
        name: 'Tso Moriri',
        slug: 'tso-moriri',
        highlight: 'Remote high-altitude wetland & Changpa plateau',
        categories: ['Adventure'],
        theme: 'alpine-lake',
        heroImage: tsoMoririHeroImg,
        attractionImages: [
          tsoMoririPrimaryLandmarksImg,
          tsoMoririCulturalTrailsImg,
          tsoMoririArtisanBazaarsImg,
        ],
      },
    ],
  },
  {
    state: 'Meghalaya',
    region: 'East & North-East India',
    summary: 'Living root bridges, glass-clear Umngot river waters, misty pine plateaus, and roaring monsoon cascades.',
    destinations: [
      {
        name: 'Shillong',
        slug: 'shillong',
        highlight: 'Umiam Lake, pine-clad hills & Khasi music culture',
        categories: ['Hill Stations', 'Family Holidays'],
        theme: 'waterfall-mist',
        heroImage: shillongHeroImg,
        attractionImages: [
          shillongPrimaryLandmarksImg,
          shillongCulturalTrailsImg,
          shillongArtisanBazaarsImg,
        ],
      },
      {
        name: 'Cherrapunji',
        slug: 'cherrapunji',
        highlight: 'Nohkalikai Falls, limestone caves & living root bridges',
        categories: ['Adventure', 'Hill Stations'],
        theme: 'waterfall-mist',
        heroImage: cherrapunjiHeroImg,
        attractionImages: [
          cherrapunjiPrimaryLandmarksImg,
          cherrapunjiCulturalTrailsImg,
          cherrapunjiArtisanBazaarsImg,
        ],
      },
      {
        name: 'Dawki',
        slug: 'dawki',
        highlight: 'Crystal-clear Umngot river boating near the border',
        categories: ['Adventure', 'Family Holidays'],
        theme: 'tropical-lagoon',
        heroImage: dawkiHeroImg,
        attractionImages: [
          dawkiPrimaryLandmarksImg,
          dawkiCulturalTrailsImg,
          dawkiArtisanBazaarsImg,
        ],
      },
      {
        name: 'Mawlynnong',
        slug: 'mawlynnong',
        highlight: 'Community-kept stone paths & bamboo skywalks',
        categories: ['Cultural Experiences', 'Family Holidays'],
        theme: 'eastern-ghats',
        heroImage: mawlynnongHeroImg,
        attractionImages: [
          mawlynnongPrimaryLandmarksImg,
          mawlynnongCulturalTrailsImg,
          mawlynnongArtisanBazaarsImg,
        ],
      },
    ],
  },
  {
    state: 'Other Indian Destinations & States',
    region: 'East & North-East India',
    summary: 'Iconic cultural capitals, island archipelagos, heritage circuits, and regional gateways across India.',
    destinations: [
      { name: 'Andaman', slug: 'andaman', highlight: 'Radhanagar coral sands, Havelock & Cellular Jail heritage', categories: ['Beach Holidays', 'Honeymoon', 'Family Holidays'], theme: 'tropical-lagoon' },
      { name: 'Lakshadweep', slug: 'lakshadweep', highlight: 'Pristine coral atolls, turquoise lagoons & marine life', categories: ['Beach Holidays', 'Honeymoon'], theme: 'tropical-lagoon' },
      {
        name: 'Delhi',
        slug: 'delhi',
        highlight: 'Red Fort, Qutub Minar, Humayun’s Tomb & culinary lanes',
        categories: ['Cultural Experiences', 'Family Holidays'],
        theme: 'heritage-ruins',
        heroImage: delhiHeroImg,
        attractionImages: [
          delhiPrimaryLandmarksImg,
          delhiCulturalTrailsImg,
          delhiArtisanBazaarsImg,
        ],
      },
      {
        name: 'Agra',
        slug: 'agra',
        highlight: 'Taj Mahal marble sunrise & Agra Fort riverfront',
        categories: ['Cultural Experiences', 'Honeymoon'],
        theme: 'heritage-ruins',
        heroImage: agraHeroImg,
        attractionImages: [
          agraPrimaryLandmarksImg,
          agraCulturalTrailsImg,
          agraArtisanBazaarsImg,
        ],
      },
      {
        name: 'Varanasi',
        slug: 'varanasi',
        highlight: 'Ancient Ganga ghats, evening aarti & Kashi heritage',
        categories: ['Temple Tours', 'Cultural Experiences'],
        theme: 'temple-gopuram',
        heroImage: varanasiHeroImg,
        attractionImages: [
          varanasiPrimaryLandmarksImg,
          varanasiCulturalTrailsImg,
          varanasiArtisanBazaarsImg,
        ],
      },
      { name: 'Darjeeling', slug: 'darjeeling', highlight: 'Kanchenjunga dawn, heritage tea gardens & toy train', categories: ['Hill Stations', 'Family Holidays'], theme: 'tea-gardens' },
      {
        name: 'Hyderabad',
        slug: 'hyderabad',
        highlight: 'Charminar, Golconda Fort & pearls heritage',
        categories: ['Cultural Experiences', 'Weekend Getaways'],
        theme: 'heritage-ruins',
        heroImage: hyderabadHeroImg,
        attractionImages: [
          hyderabadPrimaryLandmarksImg,
          hyderabadCulturalTrailsImg,
          hyderabadArtisanBazaarsImg,
        ],
      },
      {
        name: 'Mumbai',
        slug: 'mumbai',
        highlight: 'Gateway of India, Marine Drive & coastal heritage',
        categories: ['Cultural Experiences', 'Weekend Getaways'],
        theme: 'city-skyline',
        heroImage: mumbaiHeroImg,
        attractionImages: [
          mumbaiPrimaryLandmarksImg,
          mumbaiCulturalTrailsImg,
          mumbaiArtisanBazaarsImg,
        ],
      },
      {
        name: 'Lonavala',
        slug: 'lonavala',
        highlight: 'Sahyadri monsoon cliffs & Karla caves',
        categories: ['Hill Stations', 'Weekend Getaways'],
        theme: 'waterfall-mist',
        heroImage: lonavalaHeroImg,
        attractionImages: [
          lonavalaPrimaryLandmarksImg,
          lonavalaCulturalTrailsImg,
          lonavalaArtisanBazaarsImg,
        ],
      },
      {
        name: 'Mahabaleshwar',
        slug: 'mahabaleshwar',
        highlight: 'Strawberry hills, Arthur’s Seat & Venna lake',
        categories: ['Hill Stations', 'Family Holidays'],
        theme: 'eastern-ghats',
        heroImage: mahabaleshwarHeroImg,
        attractionImages: [
          mahabaleshwarPrimaryLandmarksImg,
          mahabaleshwarCulturalTrailsImg,
          mahabaleshwarArtisanBazaarsImg,
        ],
      },
      {
        name: 'Puri',
        slug: 'puri',
        highlight: 'Jagannath temple traditions & golden Bay coastline',
        categories: ['Temple Tours', 'Beach Holidays'],
        theme: 'temple-gopuram',
        heroImage: puriHeroImg,
        attractionImages: [
          puriPrimaryLandmarksImg,
          puriCulturalTrailsImg,
          puriArtisanBazaarsImg,
        ],
      },
      {
        name: 'Konark',
        slug: 'konark',
        highlight: '13th-century Sun Temple stone chariot carvings',
        categories: ['Cultural Experiences', 'Temple Tours'],
        theme: 'heritage-ruins',
        heroImage: konarkHeroImg,
        attractionImages: [
          konarkPrimaryLandmarksImg,
          konarkCulturalTrailsImg,
          konarkArtisanBazaarsImg,
        ],
      },
      {
        name: 'Sikkim',
        slug: 'sikkim',
        highlight: 'Gangtok ridges, Tsomgo glacial lake & monasteries',
        categories: ['Hill Stations', 'Adventure', 'Family Holidays'],
        theme: 'himalayan-peaks',
        heroImage: sikkimHeroImg,
        attractionImages: [
          sikkimPrimaryLandmarksImg,
          sikkimCulturalTrailsImg,
          sikkimArtisanBazaarsImg,
        ],
      },
      {
        name: 'Arunachal Pradesh',
        slug: 'arunachal-pradesh',
        highlight: 'Tawang monastery valleys & Sela alpine pass',
        categories: ['Adventure', 'Cultural Experiences'],
        theme: 'himalayan-peaks',
        heroImage: arunachalPradeshHeroImg,
        attractionImages: [
          arunachalPradeshPrimaryLandmarksImg,
          arunachalPradeshCulturalTrailsImg,
          arunachalPradeshArtisanBazaarsImg,
        ],
      },
      {
        name: 'Assam',
        slug: 'assam',
        highlight: 'Kaziranga wildlife grasslands & Brahmaputra islands',
        categories: ['Adventure', 'Cultural Experiences'],
        theme: 'eastern-ghats',
        heroImage: assamHeroImg,
        attractionImages: [
          assamPrimaryLandmarksImg,
          assamCulturalTrailsImg,
          assamArtisanBazaarsImg,
        ],
      },
      {
        name: 'Gujarat',
        slug: 'gujarat',
        highlight: 'Rann white salt desert, Gir forests & Dwarka coast',
        categories: ['Temple Tours', 'Cultural Experiences'],
        theme: 'desert-palace',
        heroImage: gujaratHeroImg,
        attractionImages: [
          gujaratPrimaryLandmarksImg,
          gujaratCulturalTrailsImg,
          gujaratArtisanBazaarsImg,
        ],
      },
      {
        name: 'Madhya Pradesh',
        slug: 'madhya-pradesh',
        highlight: 'Khajuraho temples, Bandhavgarh forests & Orchha',
        categories: ['Cultural Experiences', 'Adventure'],
        theme: 'heritage-ruins',
        heroImage: madhyaPradeshHeroImg,
        attractionImages: [
          madhyaPradeshPrimaryLandmarksImg,
          madhyaPradeshCulturalTrailsImg,
          madhyaPradeshArtisanBazaarsImg,
        ],
      },
      {
        name: 'Maharashtra',
        slug: 'maharashtra',
        highlight: 'Ajanta–Ellora rock-cut caves & Konkan coasts',
        categories: ['Cultural Experiences', 'Weekend Getaways'],
        theme: 'heritage-ruins',
        heroImage: maharashtraHeroImg,
        attractionImages: [
          maharashtraPrimaryLandmarksImg,
          maharashtraCulturalTrailsImg,
          maharashtraArtisanBazaarsImg,
        ],
      },
      {
        name: 'Odisha',
        slug: 'odisha',
        highlight: 'Chilika lagoon, Kalinga temples & artisan villages',
        categories: ['Temple Tours', 'Cultural Experiences'],
        theme: 'temple-gopuram',
        heroImage: odishaHeroImg,
        attractionImages: [
          odishaPrimaryLandmarksImg,
          odishaCulturalTrailsImg,
          odishaArtisanBazaarsImg,
        ],
      },
      {
        name: 'West Bengal',
        slug: 'west-bengal',
        highlight: 'Sundarbans mangroves, Kolkata heritage & Himalayan tea hills',
        categories: ['Cultural Experiences', 'Family Holidays'],
        theme: 'tea-gardens',
        heroImage: westBengalHeroImg,
        attractionImages: [
          westBengalPrimaryLandmarksImg,
          westBengalCulturalTrailsImg,
          westBengalArtisanBazaarsImg,
        ],
      },
    ],
  },
];

export const FLAGSHIP_DESTINATIONS: Destination[] = [
  {
    slug: 'araku-valley',
    name: 'Araku Valley',
    stateOrRegion: 'Andhra Pradesh',
    country: 'India',
    scope: 'domestic',
    featured: true,
    heroImage: '/src/assets/images/dest_araku_valley_1797001241262.jpg',
    scenicTheme: 'eastern-ghats',
    paletteSeed: 1,
    tagline: 'Misty Eastern Ghats valleys, aromatic shade-grown coffee estates, and ancient limestone caverns.',
    overview:
      'Set at roughly 910 metres above sea level in the Eastern Ghats of Andhra Pradesh, Araku Valley offers a serene upland escape from coastal Visakhapatnam. Winding rail tunnels, terraced arabica plantations, pine groves, and Borra Caves’ million-year-old stalactite formations make Araku one of South India’s most rewarding hill journeys.',
    bestTime: 'October to March (pleasant mist and coffee harvest season)',
    suggestedDuration: '2 Nights / 3 Days (or 3 Nights / 4 Days with Visakhapatnam)',
    indicativeBudgetInr: '₹6,500 – ₹14,000 per person (indicative estimate, subject to confirmation)',
    categories: ['Hill Stations', 'Family Holidays', 'Weekend Getaways'],
    attractions: [
      {
        name: 'Borra Caves',
        location: 'Ananthagiri Hills',
        description: 'Deep karst limestone caves illuminated by natural skylight openings and dramatic stalactite formations.',
        theme: 'waterfall-mist',
        image: '/assets/aistudio/image_cd153ae0.png',
      },
      {
        name: 'Araku Coffee Museum & Plantations',
        location: 'Araku Town',
        description: 'Interactive heritage showcase of tribal-grown organic Eastern Ghats arabica beans with fresh tasting notes.',
        theme: 'eastern-ghats',
        image: '/assets/aistudio/image_38d6220a.png',
      },
      {
        name: 'Katiki Waterfalls',
        location: 'Near Borra Caves',
        description: 'Fifty-foot cascade fed by the Gosthani river, reached via scenic jeep trails and short forested walks.',
        theme: 'waterfall-mist',
        image: '/assets/aistudio/image_43dd9d4a.png',
      },
      {
        name: 'Padmapuram Botanical Gardens',
        location: 'Araku Valley',
        description: 'Historic orchard and tree-top cottages surrounded by rare flowering flora and shaded walking paths.',
        theme: 'tea-gardens',
        image: '/assets/aistudio/image_f8253af3.png',
      },
    ],
    thingsToDo: [
      { title: 'Vistadome Scenic Rail Journey', category: 'Sightseeing', detail: 'Ride glass-roofed coaches from Visakhapatnam through 58 tunnels and curved mountain bridges.' },
      { title: 'Coffee Estate Tasting Walk', category: 'Cultural Experiences', detail: 'Walk shade-grown arabica plots and sample freshly roasted valley blends.' },
      { title: 'Galikonda Viewpoint Sunrise', category: 'Nature', detail: 'Watch morning cloud blankets drift across the highest ridge of the Eastern Ghats.' },
      { title: 'Tribal Museum & Dhimsa Craft', category: 'Shopping & Culture', detail: 'Explore indigenous Eastern Ghats art, handloom textiles, and bamboo craftsmanship.' },
    ],
    localFood: [
      { name: 'Bamboo Chicken (Bongulo Chicken)', description: 'Regionally spiced chicken slow-roasted inside green bamboo hollows over wood embers.', type: 'Regional Specialty' },
      { name: 'Araku Arabica Filter Coffee', description: 'Single-origin organic hill coffee prized for smooth cacao and spice undertones.', type: 'Regional Specialty' },
      { name: 'Ragi Sangati & Natu Kodi', description: 'Traditional Rayalaseema & Andhra highland millet meal paired with fiery country-style curry.', type: 'Regional Specialty' },
      { name: 'Millets & Forest Honey Sweets', description: 'Warm sesame-jaggery and wild hill honey confections sold along valley markets.', type: 'Street Food & Sweets' },
    ],
    nearbySlugs: ['visakhapatnam', 'tirupati', 'gandikota', 'vijayawada'],
    dayItinerary: {
      isPackageOutline: true,
      note: 'Outline aligned with VK Travels Visakhapatnam–Araku custom road and rail circuits. Exact timings & stays confirmed on enquiry.',
      days: [
        {
          day: 1,
          title: 'Visakhapatnam Ascent to Araku Valley',
          placesCovered: 'Visakhapatnam · Borra Caves · Galikonda Viewpoint · Araku',
          activities: [
            'Morning departure from Visakhapatnam via scenic ghat highway or Vistadome train',
            'Explore Borra Caves limestone caverns and Gosthani river gorge',
            'Pause at Galikonda Viewpoint and Ananthagiri coffee estates before valley check-in',
          ],
          travelInfo: 'Approx. 115 km mountain drive (3.5–4 hours with stops)',
          meals: 'Meals confirmed as per selected stay plan',
          overnight: 'Araku Valley resort / hotel (category confirmed on booking)',
          theme: 'eastern-ghats',
          image: '/assets/aistudio/image_cd153ae0.png',
        },
        {
          day: 2,
          title: 'Valley Gardens, Coffee Museum & Waterfalls',
          placesCovered: 'Padmapuram Gardens · Tribal Museum · Coffee Museum · Chaparai Falls',
          activities: [
            'Morning stroll through Padmapuram Botanical Gardens and Tribal Heritage Museum',
            'Visit Araku Coffee Museum for bean-to-cup tasting and local spice markets',
            'Afternoon excursion to Chaparai cascades and sunset ridge viewpoints',
          ],
          travelInfo: 'Local valley sightseeing circuit (~45 km total)',
          meals: 'Breakfast included if opted; local lunch recommendations available',
          overnight: 'Araku Valley',
          theme: 'waterfall-mist',
          image: '/assets/aistudio/image_38d6220a.png',
        },
        {
          day: 3,
          title: 'Katiki Cascades & Coastal Return',
          placesCovered: 'Katiki Waterfalls · Simhachalam (optional) · Visakhapatnam',
          activities: [
            'Early jeep trail excursion to Katiki Waterfalls',
            'Scenic descent back down the Eastern Ghats toward Visakhapatnam',
            'Evening drop at Visakhapatnam railway station or airport',
          ],
          travelInfo: 'Approx. 115 km return drive to Visakhapatnam',
          meals: 'Subject to final package confirmation',
          overnight: 'Departure / optional Visakhapatnam extension',
          theme: 'coastal-palm',
          image: '/assets/aistudio/image_43dd9d4a.png',
        },
      ],
    },
  },
  {
    slug: 'tirupati',
    name: 'Tirupati',
    stateOrRegion: 'Andhra Pradesh',
    country: 'India',
    scope: 'domestic',
    featured: true,
    scenicTheme: 'temple-gopuram',
    heroImage: '/assets/aistudio/image_d809fd36.png',
    paletteSeed: 2,
    tagline: 'Sacred Seven Hills of Tirumala, ancient Dravidian gopurams, and peaceful forest waterfalls.',
    overview:
      'Home to VK Travels’ headquarters, Tirupati sits at the foothills of the sacred Seshachalam range in Andhra Pradesh. Beyond the revered Sri Venkateswara Temple atop Tirumala, the region encompasses Sri Padmavathi Ammavari Temple in Tiruchanur, Sri Kalahasti, Kapila Theertham cascades, Chandragiri Fort, and lush Talakona forest trails.',
    bestTime: 'September to March (pleasant darshan weather and festival months)',
    suggestedDuration: '2 Nights / 3 Days',
    indicativeBudgetInr: '₹5,000 – ₹12,000 per person (indicative estimate, subject to confirmation)',
    categories: ['Temple Tours', 'Family Holidays', 'Weekend Getaways'],
    attractions: [
      { name: 'Sri Venkateswara Temple, Tirumala', location: 'Tirumala Hills', description: 'One of the world’s most visited sacred hill shrines, nestled amidst the seven forested peaks of Seshachalam.', theme: 'temple-gopuram', image: '/assets/aistudio/image_878b96fa.png' },
      { name: 'Sri Padmavathi Ammavari Temple', location: 'Tiruchanur', description: 'Serene temple complex 5 km from central Tirupati, integral to every pilgrimage circuit.', theme: 'temple-gopuram', image: '/assets/aistudio/image_af50fc1d.png' },
      { name: 'Kapila Theertham & Talakona Falls', location: 'Seshachalam Forest', description: 'Sacred cliffside Shiva shrine beneath monsoon cascades and Andhra’s tallest forest waterfall.', theme: 'waterfall-mist', image: '/assets/aistudio/image_7d6075af.png' },
      { name: 'Chandragiri Fort', location: 'Chandragiri', description: '11th-century Vijayanagara royal citadel with Raja and Rani Mahal stone pavilions.', theme: 'heritage-ruins', image: '/assets/aistudio/image_4b690c86.png' },
    ],
    thingsToDo: [
      { title: 'Tirupati–Kalahasti Temple Circuit', category: 'Temple Tours', detail: 'Chauffeured temple circuit covering Tiruchanur, Govindaraja Swamy, Kapila Theertham, and Sri Kalahasti.' },
      { title: 'Silathoranam & Srivari Padalu', category: 'Nature & Heritage', detail: 'Visit the rare natural rock arch atop Tirumala hills and panoramic valley viewpoints.' },
      { title: 'Talakona Rainforest Day Drive', category: 'Nature', detail: 'Guided morning drive into Sri Venkateswara National Park for canopy walks and waterfalls.' },
      { title: 'Kalamkari & Kondapalli Craft Shopping', category: 'Shopping', detail: 'Browse authentic hand-painted Sri Kalahasti kalamkari textiles near Tirupati bazaars.' },
    ],
    localFood: [
      { name: 'Tirupati Laddu & Pulihora', description: 'Celebrated sacred prasadams crafted with aromatic ghee, cashews, and traditional temple spices.', type: 'Vegetarian' },
      { name: 'Andhra Meals on Banana Leaf', description: 'Wholesome midday thali featuring pappu, gongura pachadi, sambar, and crisp appadam.', type: 'Vegetarian' },
      { name: 'Pesarattu & Ginger Chutney', description: 'Crisp green-gram crepes served hot for early morning breakfast before hill ascent.', type: 'Vegetarian' },
      { name: 'Ragi Mudda & Groundnut Chutney', description: 'Classic Rayalaseema comfort platter prized by pilgrims and locals alike.', type: 'Regional Specialty' },
    ],
    nearbySlugs: ['gandikota', 'vijayawada', 'araku-valley', 'mysore'],
    dayItinerary: {
      isPackageOutline: true,
      note: 'Customisable private car & hotel plans operated directly from our Tirupati base. Darshan tickets are arranged directly by travellers via official TTD portals.',
      days: [
        {
          day: 1,
          title: 'Arrival & Local Tirupati Shrines',
          placesCovered: 'Tirupati · Tiruchanur · Kapila Theertham · Govindaraja Swamy Temple',
          activities: [
            'Pickup from Tirupati Airport, Railway Station, or Bus Terminal by private VK Travels cab',
            'Visit Sri Padmavathi Ammavari Temple at Tiruchanur and Kapila Theertham',
            'Evening visit to Sri Govindaraja Swamy Temple and local markets',
          ],
          travelInfo: 'Local private vehicle circuit (~35 km)',
          meals: 'Confirmed per hotel selection',
          overnight: 'Tirupati hotel (category confirmed on enquiry)',
          theme: 'temple-gopuram',
          image: '/assets/aistudio/image_2550b0c6.png',
        },
        {
          day: 2,
          title: 'Tirumala Seven Hills & Scenic Points',
          placesCovered: 'Tirumala · Papavinasam · Akasa Ganga · Silathoranam',
          activities: [
            'Early morning drive up the scenic Tirumala ghat road',
            'Temple visit as per pilgrim’s scheduled darshan slot',
            'Afternoon tour of Papavinasam, Akasa Ganga, Chakra Theertham, and Silathoranam',
          ],
          travelInfo: 'Ghat climb & Tirumala local points (~55 km round trip)',
          meals: 'Vegetarian dining options along Tirumala & Tirupati',
          overnight: 'Tirupati',
          theme: 'eastern-ghats',
          image: '/assets/aistudio/image_b8873dda.png',
        },
        {
          day: 3,
          title: 'Sri Kalahasti & Kanipakam / Departure',
          placesCovered: 'Sri Kalahasti · Chandragiri Fort · Departure',
          activities: [
            'Morning drive to Sri Kalahasti Vayu Linga Temple (approx. 38 km)',
            'Optional afternoon stop at Chandragiri Fort or Kanipakam',
            'Drop-off at Tirupati station / airport for onward journey',
          ],
          travelInfo: 'Approx. 85–110 km depending on onward route',
          meals: 'Subject to final itinerary confirmation',
          overnight: 'Departure',
          theme: 'heritage-ruins',
          image: '/assets/aistudio/image_bb057240.png',
        },
      ],
    },
  },
  {
    slug: 'kerala',
    name: 'Kerala (Munnar & Alleppey)',
    stateOrRegion: 'Kerala',
    country: 'India',
    scope: 'domestic',
    featured: true,
    heroImage: '/src/assets/images/dest_kerala_backwaters_1797001242919.jpg',
    scenicTheme: 'coastal-palm',
    paletteSeed: 3,
    tagline: 'Emerald Western Ghats tea valleys, fragrant spice groves, and unhurried backwater houseboats.',
    overview:
      'Known affectionately as God’s Own Country, Kerala pairs cool high-altitude mist in Munnar and Thekkady with the tranquil lagoon network of Alleppey and Kumarakom. Whether gliding past coconut-fringed paddy fields on a wooden kettuvallam or walking tea-carpeted hills, Kerala delivers restorative travel for families and honeymooners alike.',
    bestTime: 'September to March (cool mist in hills & crisp backwater evenings)',
    suggestedDuration: '4 Nights / 5 Days or 5 Nights / 6 Days',
    indicativeBudgetInr: '₹14,500 – ₹32,000 per person (indicative estimate, subject to confirmation)',
    categories: ['Honeymoon', 'Family Holidays', 'Hill Stations', 'Cruise Holidays'],
    attractions: [
      { name: 'Alleppey Backwaters', location: 'Alappuzha', description: 'Interconnected lagoons and canals explored via private thatched wooden houseboats.', theme: 'coastal-palm', image: '/assets/aistudio/image_a1196195.png' },
      { name: 'Munnar Tea Estates', location: 'Idukki District', description: 'Rolling emerald hills carpeted in heritage tea plantations and mist-shrouded peaks.', theme: 'tea-gardens', image: '/assets/aistudio/image_25ab3d00.png' },
      { name: 'Periyar Wildlife Sanctuary', location: 'Thekkady', description: 'Forested lake reserve famed for spice gardens, bamboo rafting, and wildlife spotting.', theme: 'waterfall-mist', image: '/assets/aistudio/image_165bfc4e.png' },
      { name: 'Fort Kochi Waterfront', location: 'Kochi', description: 'Historic spice port known for cantilevered Chinese fishing nets and colonial lanes.', theme: 'heritage-ruins', image: '/assets/aistudio/image_b8e2ab32.png' },
    ],
    thingsToDo: [
      { title: 'Overnight Houseboat Cruise', category: 'Cruise Holidays', detail: 'Drift through Vembanad and Punnamada canals with freshly prepared Kerala meals on board.' },
      { title: 'Eravikulam & Top Station Views', category: 'Nature', detail: 'Spot Nilgiri tahr on high grasslands and gaze over the Western Ghats escarpment.' },
      { title: 'Kathakali & Kalaripayattu Evenings', category: 'Cultural Experiences', detail: 'Witness classical dance-drama and traditional martial arts in Thekkady or Kochi.' },
      { title: 'Spice Plantation Walk', category: 'Local Exploration', detail: 'Discover cardamom, black pepper, vanilla, and cinnamon growing in shaded estates.' },
    ],
    localFood: [
      { name: 'Kerala Sadya', description: 'Festive vegetarian feast served on banana leaf with avial, olan, sambar, and palada payasam.', type: 'Vegetarian' },
      { name: 'Appam with Vegetable / Coconut Stew', description: 'Lacy fermented rice hoppers paired with fragrant coconut-milk stew.', type: 'Regional Specialty' },
      { name: 'Karimeen Pollichathu', description: 'Pearl-spot fish marinated in shallots and spices, wrapped and steamed in banana leaf.', type: 'Coastal & Seafood' },
      { name: 'Malabar Parotta & Tea', description: 'Flaky layered flatbread served alongside fresh high-range estate tea.', type: 'Street Food & Sweets' },
    ],
    nearbySlugs: ['munnar', 'alleppey', 'ooty', 'kodaikanal'],
    dayItinerary: {
      isPackageOutline: true,
      note: 'Aligned with VK Travels 5N/6D Kerala itineraries (Kochi – Munnar – Thekkady – Alleppey). Final hotel & houseboat category confirmed on booking.',
      days: [
        {
          day: 1,
          title: 'Arrival in Kochi & Scenic Ascent to Munnar',
          placesCovered: 'Kochi · Cheeyappara Waterfalls · Valara Falls · Munnar',
          activities: [
            'Receive at Kochi Airport / Ernakulam Station by dedicated cab',
            'Drive upward through spice valleys with photo halts at Cheeyappara & Valara Falls',
            'Evening check-in at Munnar hills resort',
          ],
          travelInfo: 'Approx. 130 km (4–4.5 hours scenic drive)',
          meals: 'Subject to chosen hotel plan',
          overnight: 'Munnar',
          theme: 'tea-gardens',
          image: destKeralaDay1FallsImg,
        },
        {
          day: 2,
          title: 'Munnar Tea Estates & Mountain Lakes',
          placesCovered: 'Eravikulam National Park · Tea Museum · Mattupetty Dam · Echo Point',
          activities: [
            'Morning visit to Eravikulam National Park and Tea Museum',
            'Afternoon drive along Mattupetty Lake, Kundala Dam, and Echo Point',
          ],
          travelInfo: 'Local Munnar hill circuit (~55 km)',
          meals: 'Breakfast if included in hotel plan',
          overnight: 'Munnar',
          theme: 'eastern-ghats',
          image: destKeralaDay2MunnarLakesImg,
        },
        {
          day: 3,
          title: 'Munnar to Thekkady Spice Country',
          placesCovered: 'Lockhart Gap · Spice Plantations · Periyar Lake',
          activities: [
            'Drive through cardamom hills to Thekkady',
            'Afternoon spice garden walk and optional Periyar lake boat ride',
            'Evening option to attend Kathakali cultural show',
          ],
          travelInfo: 'Approx. 95 km (3 hours)',
          meals: 'Breakfast if included in hotel plan',
          overnight: 'Thekkady',
          theme: 'waterfall-mist',
          image: destKeralaDay3ThekkadySpicesImg,
        },
        {
          day: 4,
          title: 'Alleppey Backwater Houseboat Experience',
          placesCovered: 'Alleppey · Vembanad Backwaters · Village Canals',
          activities: [
            'Morning descent from Thekkady to Alleppey jetty',
            'Board private houseboat by midday for tranquil backwater cruising',
            'Sunset deck relaxation anchored along quiet palm-lined canals',
          ],
          travelInfo: 'Approx. 140 km (4 hours)',
          meals: 'Houseboat onboard meals typically included (confirmed at booking)',
          overnight: 'Alleppey Houseboat / Lakeside Resort',
          theme: 'coastal-palm',
          image: destKeralaDay4AlleppeyHouseboatImg,
        },
        {
          day: 5,
          title: 'Fort Kochi & Departure',
          placesCovered: 'Alleppey · Fort Kochi · Departure',
          activities: [
            'Morning disembarkation and transfer to Kochi',
            'Optional Fort Kochi heritage stroll if flight/train schedule permits',
            'Drop-off at Kochi Airport / Railway Station',
          ],
          travelInfo: 'Approx. 85 km (2 hours)',
          meals: 'Morning breakfast per stay plan',
          overnight: 'Departure',
          theme: 'heritage-ruins',
          image: destKeralaDay5FortKochiImg,
        },
      ],
    },
  },
  {
    slug: 'ooty',
    name: 'Ooty',
    stateOrRegion: 'Tamil Nadu',
    country: 'India',
    scope: 'domestic',
    featured: true,
    scenicTheme: 'tea-gardens',
    heroImage: '/assets/aistudio/image_31a02a58.png',
    paletteSeed: 4,
    tagline: 'Queen of the Nilgiris with heritage mountain trains, rose terraces, and eucalyptus-scented ridges.',
    overview:
      'Tucked high within the Nilgiri Biosphere Reserve of Tamil Nadu, Ooty (Udhagamandalam) and neighbouring Coonoor captivate visitors with rolling tea slopes, cool mountain air, botanical gardens dating back to 1848, and the UNESCO-listed Nilgiri Mountain Railway.',
    bestTime: 'March to June & September to November',
    suggestedDuration: '3 Nights / 4 Days',
    indicativeBudgetInr: '₹9,000 – ₹21,000 per person (indicative estimate, subject to confirmation)',
    categories: ['Hill Stations', 'Family Holidays', 'Honeymoon', 'Weekend Getaways'],
    attractions: [
      { name: 'Government Botanical Gardens', location: 'Ooty', description: '55-acre terraced gardens displaying rare ferns, Italian flower beds, and a 20-million-year-old fossilized tree.', theme: 'tea-gardens', image: '/assets/aistudio/image_f5fd0dd8.png' },
      { name: 'Doddabetta Peak', location: 'Nilgiris', description: 'Highest point in the Nilgiri mountains (2,637m) offering sweeping vistas of misty valleys.', theme: 'eastern-ghats', image: '/assets/aistudio/image_99ce22b7.png' },
      { name: 'Sim’s Park & Dolphin’s Nose', location: 'Coonoor', description: 'Short scenic excursion featuring deep ravine viewpoints and heritage tea estates.', theme: 'waterfall-mist', image: '/assets/aistudio/image_9602eef0.png' },
      { name: 'Pykara Lake & Waterfalls', location: 'Gudalur Road', description: 'Pine-bordered alpine lake and gentle cascades ideal for serene afternoon drives.', theme: 'alpine-lake', image: '/assets/aistudio/image_625a6a1b.png' },
    ],
    thingsToDo: [
      { title: 'Nilgiri Mountain Toy Train', category: 'Sightseeing', detail: 'Ride the blue heritage coaches between Coonoor and Ooty across stone viaducts.' },
      { title: 'Ooty Lake Boating', category: 'Family Holidays', detail: 'Spend a relaxed hour paddling along eucalyptus-lined waters.' },
      { title: 'Homemade Chocolate & Nilgiri Tea Shopping', category: 'Shopping & Food', detail: 'Pick up artisan fudge, eucalyptus oil, and high-grown Nilgiri orthodox tea.' },
      { title: 'Emerald & Avalanche Scenic Drive', category: 'Nature', detail: 'Venture off-beat into quiet shola grasslands and misty reservoir shores.' },
    ],
    localFood: [
      { name: 'Ooty Varkey & Nilgiri Chai', description: 'Flaky, crisp baked pastry served warm alongside aromatic high-grown Nilgiri tea.', type: 'Street Food & Sweets' },
      { name: 'Artisanal Hill Chocolates', description: 'Locally crafted dark, fruit-and-nut, and roasted almond fudges.', type: 'Street Food & Sweets' },
      { name: 'Kongu & Nilgiri Vegetarian Meals', description: 'Steaming South Indian thalis paired with fresh hill-grown carrots, beans, and chutneys.', type: 'Vegetarian' },
      { name: 'Badaga Traditional Cuisine', description: 'Hearty regional preparations using local grains, beans, and mountain herbs.', type: 'Regional Specialty' },
    ],
    nearbySlugs: ['kodaikanal', 'mysore', 'coorg', 'wayanad'],
    dayItinerary: {
      isPackageOutline: true,
      note: 'Sample VK Travels Ooty–Coonoor private road tour outline. Can be paired seamlessly with Mysore or Coimbatore pickups.',
      days: [
        {
          day: 1,
          title: 'Arrival & Ooty Lake Leisure',
          placesCovered: 'Coimbatore / Mysore Pickup · Botanical Gardens · Ooty Lake',
          activities: [
            'Ascend 36 hairpin bends or Kalhatti ghat route into Ooty',
            'Afternoon visit to Government Botanical Gardens and Ooty Lake',
          ],
          travelInfo: 'Approx. 90 km from Coimbatore / 125 km from Mysore',
          meals: 'Confirmed per selected hotel plan',
          overnight: 'Ooty',
          theme: 'tea-gardens',
          image: '/assets/aistudio/image_08e7211b.png',
        },
        {
          day: 2,
          title: 'Doddabetta Peak & Coonoor Heritage Train',
          placesCovered: 'Doddabetta · Tea Factory · Sim’s Park · Dolphin’s Nose',
          activities: [
            'Morning panorama from Doddabetta Peak & Tea Museum visit',
            'Take the Nilgiri Mountain Railway ride to Coonoor and explore Sim’s Park & Dolphin’s Nose',
          ],
          travelInfo: 'Local circuit (~45 km)',
          meals: 'Breakfast if included in hotel plan',
          overnight: 'Ooty',
          theme: 'eastern-ghats',
          image: '/assets/aistudio/image_28b12a92.png',
        },
        {
          day: 3,
          title: 'Pykara Falls, Pine Forest & Departure',
          placesCovered: 'Shooting Point · Pine Forest · Pykara Lake · Departure',
          activities: [
            'Morning tour of Wenlock Downs pastures, Pine Forest, and Pykara Lake',
            'Afternoon descent for onward rail or flight departure',
          ],
          travelInfo: 'Return drive to Coimbatore / Mysore / Bangalore',
          meals: 'Subject to package confirmation',
          overnight: 'Departure',
          theme: 'alpine-lake',
          image: '/assets/aistudio/image_4c4cbf2a.png',
        },
      ],
    },
  },
  {
    slug: 'andaman',
    name: 'Andaman',
    stateOrRegion: 'Andaman & Nicobar Islands',
    country: 'India',
    scope: 'domestic',
    featured: true,
    heroImage: '/assets/aistudio/image_7a03187e.png',
    scenicTheme: 'tropical-lagoon',
    paletteSeed: 5,
    tagline: 'Emerald Bay of Bengal archipelago with coral reefs, white-sand coves, and maritime history.',
    overview:
      'Floating far out in the turquoise Bay of Bengal, the Andaman Islands pair historic Port Blair landmarks with some of Asia’s clearest waters on Swaraj Dweep (Havelock) and Shaheed Dweep (Neil Island). Pristine mangrove creeks, gentle coral reefs, and powdery beaches like Radhanagar make Andaman ideal for relaxed family holidays and romantic getaways.',
    bestTime: 'October to May (calm seas, clear snorkelling visibility, gentle breezes)',
    suggestedDuration: '4 Nights / 5 Days or 5 Nights / 6 Days',
    indicativeBudgetInr: '₹22,000 – ₹45,000 per person excluding flights (indicative estimate, subject to confirmation)',
    categories: ['Beach Holidays', 'Honeymoon', 'Family Holidays', 'Cruise Holidays'],
    attractions: [
      { name: 'Radhanagar Beach (Beach No. 7)', location: 'Havelock Island', description: 'Wide crescent of fine white sand framed by lush tropical forest and gentle twilight surf.', theme: 'tropical-lagoon', image: '/assets/aistudio/image_a4f1f435.png' },
      { name: 'Cellular Jail National Memorial', location: 'Port Blair', description: 'Poignant colonial heritage complex with evening Light & Sound storytelling.', theme: 'heritage-ruins', image: '/assets/aistudio/image_b036881a.png' },
      { name: 'Elephant Beach & Coral Reefs', location: 'Havelock Island', description: 'Calm turquoise shallows suited for guided snorkelling and sea walking.', theme: 'coastal-palm', image: '/assets/aistudio/image_2472a4b9.png' },
      { name: 'Natural Coral Bridge', location: 'Neil Island', description: 'Dramatic tidal rock arch flanked by reef pools and quiet coastal paths.', theme: 'island-cliff', image: '/assets/aistudio/image_6b01d7d7.png' },
    ],
    thingsToDo: [
      { title: 'High-Speed Inter-Island Ferry', category: 'Cruise Holidays', detail: 'Sail between Port Blair, Havelock, and Neil Island aboard comfortable catamarans.' },
      { title: 'Guided Snorkelling & Scuba', category: 'Adventure', detail: 'Explore vibrant hard and soft coral gardens around North Bay or Elephant Beach.' },
      { title: 'Ross Island Heritage Walk', category: 'Cultural Experiences', detail: 'Walk shaded banyan-draped ruins of historic island settlements across the harbour.' },
      { title: 'Kalapathar Sunrise', category: 'Beach Holidays', detail: 'Catch quiet dawn colours against volcanic black shore rocks and emerald water.' },
    ],
    localFood: [
      { name: 'Grilled Reef Fish & Lobster', description: 'Fresh island catch grilled gently with coastal lime, garlic, and mild spices.', type: 'Coastal & Seafood' },
      { name: 'Coconut Prawn Curry', description: 'Delicate spiced curry simmered in fresh tropical coconut milk and curry leaves.', type: 'Coastal & Seafood' },
      { name: 'South Indian & Bengali Coastal Thalis', description: 'Widely available comforting rice, dal, and vegetable curries across Port Blair and Havelock.', type: 'Vegetarian' },
      { name: 'Tender Island Coconut Water', description: 'Freshly chilled coconut refreshment found along every beach path.', type: 'Regional Specialty' },
    ],
    nearbySlugs: ['lakshadweep', 'visakhapatnam', 'puri', 'goa'],
  },
  {
    slug: 'lakshadweep',
    name: 'Lakshadweep',
    stateOrRegion: 'Lakshadweep Islands',
    country: 'India',
    scope: 'domestic',
    featured: false,
    heroImage: '/assets/aistudio/image_0abf62f2.png',
    scenicTheme: 'tropical-lagoon',
    paletteSeed: 4,
    tagline: 'Remote Arabian Sea coral atolls with glassy turquoise lagoons, sandbanks, and unhurried island life.',
    overview:
      'Literally meaning “a thousand islands”, Lakshadweep is India’s pristine coral archipelago in the Laccadive Sea. Accessible with regulated island entry permits, calm hubs like Agatti, Bangaram, Thinnakara, and Kalpitty invite unhurried lagoon boat rides, reef snorkelling, sunset sandbank walks, and warm coconut-rich coastal cuisine far away from crowded city beaches.',
    bestTime: 'October to mid-May (calm lagoons, bright underwater visibility, pleasant breezes)',
    suggestedDuration: '3 Nights / 4 Days or 4 Nights / 5 Days',
    indicativeBudgetInr: 'Indicative quote on enquiry (includes island permit & boat transfers; flights quoted live)',
    categories: ['Beach Holidays', 'Honeymoon', 'Family Holidays', 'Adventure'],
    attractions: [
      {
        name: 'Agatti Island Lagoon',
        location: 'Agatti',
        description: 'Gateway island famed for its coral-ringed shallow lagoon, palm-lined beaches, coastal town walks, and fresh island seafood.',
        theme: 'coastal-palm',
        image: '/assets/aistudio/image_08abb92a.png',
      },
      {
        name: 'Bangaram Island',
        location: 'Laccadive Sea',
        description: 'Teardrop coral atoll ~1.5 hours by boat from Agatti, with dolphins, green sea turtles, and colourful reef fish spotted along the crossing.',
        theme: 'tropical-lagoon',
        image: '/assets/aistudio/image_3ff576a0.png',
      },
      {
        name: 'Thinnakara Island',
        location: 'North of Bangaram',
        description: 'Powdery white sandbanks, crystal-clear turquoise flats, and peaceful evening tea overlooking the sunset horizon.',
        theme: 'tropical-lagoon',
        image: '/assets/aistudio/image_ec43f37e.png',
      },
      {
        name: 'Kalpitty Island',
        location: 'Off Agatti',
        description: 'Serene uninhabited coral islet ~45 minutes south by boat, cherished for lagoon views and vibrant orange-and-pink sunsets.',
        theme: 'island-cliff',
        image: '/assets/aistudio/image_1ae8e2f6.png',
      },
    ],
    thingsToDo: [
      {
        title: 'Laccadive Sea Island Hopping (Bangaram & Thinnakara)',
        category: 'Cruise Holidays',
        detail: 'Cruise across bright blue lagoons from Agatti, keeping watch for dolphins, green turtles, and tropical reef fish below the water.',
      },
      {
        title: 'Scuba Diving & Lagoon Water Sports at Agatti',
        category: 'Adventure',
        detail: 'Explore vibrant hard and soft coral reefs, motor boating, and wave activities in calm protected waters (optional at own cost).',
      },
      {
        title: 'Kalpitty Island Sunset Boat Excursion',
        category: 'Beach Holidays',
        detail: 'Take a scenic 45-minute afternoon boat across clear sea waters to unwind on empty coral shores as the sky turns orange and pink.',
      },
      {
        title: 'Agatti Town Stroll & Sunset Beach Tea',
        category: 'Cultural Experiences',
        detail: 'Discover relaxed small-town island life, coconut-lined lanes, and quiet sunset tea rituals right beside the water.',
      },
    ],
    localFood: [
      {
        name: 'Island Reef Fish & Spiced Tuna Curry',
        description: 'Fresh local catch simmered gently in freshly pressed coconut milk, shallots, curry leaves, and mild coastal spices.',
        type: 'Coastal & Seafood',
      },
      {
        name: 'Mus Kavaab (Spiced Tuna Skewers / Medallions)',
        description: 'Signature Lakshadweep tuna preparation marinated with crushed pepper, cardamom, cloves, and fragrant spices.',
        type: 'Coastal & Seafood',
      },
      {
        name: 'Coconut Appam, Puttu & Vegetable Stew',
        description: 'Warm steamed rice-and-coconut breakfast breads served alongside comforting vegetarian lentil curries and coconut chutney.',
        type: 'Vegetarian',
      },
      {
        name: 'Batla Appam & Fresh Tender Coconut',
        description: 'Traditional steamed coconut-cardamom sweet pudding and chilled island tender coconuts served fresh by the beach.',
        type: 'Street Food & Sweets',
      },
    ],
    nearbySlugs: ['andaman', 'kerala', 'goa', 'maldives'],
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    stateOrRegion: 'South-East Asia',
    country: 'Singapore',
    scope: 'international',
    featured: true,
    heroImage: '/src/assets/images/dest_singapore_skyline_1797001240527.jpg',
    scenicTheme: 'city-skyline',
    paletteSeed: 6,
    tagline: 'Garden-city skyline, futuristic Marina Bay domes, Sentosa island thrills, and heritage quarters.',
    overview:
      'Singapore blends effortless modern infrastructure with vibrant multicultural neighbourhoods—Chinatown, Little India, and Kampong Gelam—alongside world-leading attractions like Gardens by the Bay, Universal Studios Singapore, Night Safari, and Jewel Changi. It is a favourite first international family destination from South India.',
    bestTime: 'Year-round (February to April & June to August are particularly pleasant)',
    suggestedDuration: '3 Nights / 4 Days, 4 Nights / 5 Days, or 5 Nights / 6 Days',
    indicativeBudgetInr: '₹42,000 – ₹78,000 per person excluding flights (indicative estimate, subject to confirmation)',
    categories: ['Family Holidays', 'Honeymoon', 'Cultural Experiences', 'Cruise Holidays'],
    attractions: [
      { name: 'Gardens by the Bay', location: 'Marina Bay', description: 'Iconic Supertree Grove, misty Cloud Forest waterfall dome, and seasonal Flower Dome displays.', theme: 'city-skyline', image: sgGardensSupertreesImg },
      { name: 'Sentosa Island & Universal Studios', location: 'Sentosa', description: 'Cable car crossings, themed movie zones, S.E.A. Aquarium, and Wings of Time evening show.', theme: 'tropical-lagoon', image: sgUniversalStudiosImg },
      { name: 'Singapore Night Safari', location: 'Mandai Wildlife Reserve', description: 'Open-air nocturnal wildlife tram journey through naturalistic Asian and African habitats.', theme: 'eastern-ghats', image: sgNightSafariImg },
      { name: 'Marina Bay Sands SkyPark & River', location: 'Marina Bay', description: 'Panoramic city-wide observation deck and evening Spectra light-and-water symphony.', theme: 'city-skyline', image: sgMerlionParkImg },
    ],
    thingsToDo: [
      { title: 'Sentosa Cable Car & Beach Walk', category: 'Family Holidays', detail: 'Glide high above Keppel Harbour into Sentosa’s resorts and beaches.' },
      { title: 'Little India & Kampong Gelam Stroll', category: 'Cultural Experiences', detail: 'Discover colourful shophouses, heritage temples, and textile arcades.' },
      { title: 'Singapore River Bumboat Cruise', category: 'Cruise Holidays', detail: 'Sail past Clarke Quay and illuminated colonial-meets-modern skyscrapers.' },
      { title: 'Orchard Road & Jewel Changi', category: 'Shopping & Food', detail: 'Marvel at the indoor HSBC Rain Vortex waterfall and vibrant shopping boulevards.' },
    ],
    localFood: [
      { name: 'Little India Authentic South Indian Meals', description: 'Comforting dosas, filter coffee, and vegetarian thalis minutes from major city hotels.', type: 'Vegetarian' },
      { name: 'Hainanese Chicken Rice', description: 'Singapore’s signature fragrant rice dish served with poached chicken and ginger-chilli dips.', type: 'Regional Specialty' },
      { name: 'Kaya Toast & Kopi', description: 'Crisp toasted bread layered with coconut-pandan jam and butter, paired with local coffee.', type: 'Street Food & Sweets' },
      { name: 'Chilli Crab & Satay at Lau Pa Sat', description: 'Open-air hawker dining showcasing fiery coastal flavours under historic cast-iron arches.', type: 'Coastal & Seafood' },
    ],
    nearbySlugs: ['malaysia', 'thailand', 'bali', 'sri-lanka'],
    dayItinerary: {
      isPackageOutline: true,
      note: 'VK Travels offers three dedicated Singapore durations (3N/4D, 4N/5D, and 5N/6D). Explore individual package pages below for full brochure details.',
      days: [
        {
          day: 1,
          title: 'Arrival & Night Safari Adventure',
          placesCovered: 'Changi Airport · Hotel Check-in · Mandai Night Safari',
          activities: [
            'Airport meet-and-assist and private transfer to city hotel',
            'Evening excursion to Singapore Night Safari with tram ride and animal showcase',
          ],
          travelInfo: 'Seat-in-coach / private transfers as selected',
          meals: 'Confirmed per package selection',
          overnight: 'Singapore',
          theme: 'city-skyline',
          image: sgNightSafariImg,
        },
        {
          day: 2,
          title: 'City Orientation & Sentosa Island',
          placesCovered: 'Merlion Park · Chinatown · Little India · Sentosa Island',
          activities: [
            'Half-day guided city tour covering Merlion Park, Orchard Road, and heritage quarters',
            'Afternoon Sentosa cable car crossing, Madame Tussauds / SkyHelix or Wings of Time show',
          ],
          travelInfo: 'Guided coach transfers',
          meals: 'Breakfast included if hotel-inclusive plan chosen',
          overnight: 'Singapore',
          theme: 'tropical-lagoon',
          image: sgCableCarImg,
        },
        {
          day: 3,
          title: 'Universal Studios Singapore / Gardens by the Bay',
          placesCovered: 'Resorts World Sentosa · Marina Bay Gardens',
          activities: [
            'Full-day thrills at Universal Studios Singapore or botanical exploration at Gardens by the Bay',
            'Evening light show at Supertree Grove or Marina Bay waterfront',
          ],
          travelInfo: 'Two-way transfers as per itinerary',
          meals: 'Breakfast included if hotel-inclusive plan chosen',
          overnight: 'Singapore',
          theme: 'city-skyline',
          image: sgGardensSupertreesImg,
        },
        {
          day: 4,
          title: 'Jewel Changi & Departure',
          placesCovered: 'Orchard / Little India Shopping · Jewel Changi · Departure',
          activities: [
            'Leisure morning for souvenir shopping or Marina Bay SkyPark',
            'Transfer to Changi Airport for return flight',
          ],
          travelInfo: 'Airport transfer',
          meals: 'Breakfast per hotel plan',
          overnight: 'Departure',
          theme: 'city-skyline',
          image: sgJewelChangiImg,
        },
      ],
    },
  },
  {
    slug: 'bali',
    name: 'Bali',
    stateOrRegion: 'Indonesia',
    country: 'Indonesia',
    scope: 'international',
    featured: true,
    heroImage: '/src/assets/images/dest_bali_coast_1797001241830.jpg',
    scenicTheme: 'island-cliff',
    paletteSeed: 7,
    tagline: 'Clifftop sea temples, terraced Ubud rice paddies, volcanic highlands, and gentle ocean sunsets.',
    overview:
      'Bali offers an extraordinary mix of spiritual temple heritage, lush central jungle retreats around Ubud, scenic volcanic ridges at Kintamani, and dramatic ocean cliffs at Uluwatu and Nusa Penida. Beloved by honeymooners and families alike, Bali pairs soulful warmth with accessible island exploration.',
    bestTime: 'April to October (dry sunny island season)',
    suggestedDuration: '4 Nights / 5 Days or 6 Nights / 7 Days',
    indicativeBudgetInr: '₹36,000 – ₹72,000 per person excluding flights (indicative estimate, subject to confirmation)',
    categories: ['Honeymoon', 'Beach Holidays', 'Cultural Experiences', 'Adventure'],
    attractions: [
      { name: 'Uluwatu Cliff Temple', location: 'South Bali', description: '11th-century sea temple perched 70 metres above crashing Indian Ocean waves with sunset Kecak performances.', theme: 'island-cliff', image: baliUluwatuSunsetImg },
      { name: 'Tegalalang Rice Terraces', location: 'Ubud', description: 'Emerald stepped paddies sculpted across lush coconut valleys using traditional subak irrigation.', theme: 'tea-gardens', image: bali3n4dRiceTerracesImg },
      { name: 'Tanah Lot Sea Shrine', location: 'Tabanan Coast', description: 'Iconic offshore rock temple framed by dramatic sunset surf.', theme: 'coastal-palm', image: baliTanahLotSunsetImg },
      { name: 'Nusa Penida Kelingking Cliff', location: 'Nusa Penida Island', description: 'Soaring limestone headlands overlooking vivid turquoise coves.', theme: 'tropical-lagoon', image: bali5n6dKelingkingBeachImg },
    ],
    thingsToDo: [
      { title: 'Kintamani Volcano & Coffee Tasting', category: 'Sightseeing', detail: 'Enjoy panoramic views of Mount Batur caldera alongside Luwak and spiced Balinese coffee.' },
      { title: 'Nusa Penida Island Boat Tour', category: 'Adventure', detail: 'Day ferry to Kelingking Cliff, Broken Beach, and Angel’s Billabong.' },
      { title: 'Ubud Art Markets & Sacred Monkey Forest', category: 'Cultural Experiences', detail: 'Browse handwoven rattan, silver crafts, and shaded stone shrines.' },
      { title: 'Tanjung Benoa Water Sports', category: 'Beach Holidays', detail: 'Try parasailing, banana boat rides, and glass-bottom coral trips.' },
    ],
    localFood: [
      { name: 'Nasi Goreng & Mie Goreng', description: 'Classic Indonesian wok-fried rice or noodles topped with crisp shallots and fresh vegetables.', type: 'Regional Specialty' },
      { name: 'Gado-Gado', description: 'Warm steamed vegetables, tofu, and tempeh dressed in aromatic roasted peanut sauce.', type: 'Vegetarian' },
      { name: 'Jimbaran Sunset Grilled Seafood', description: 'Fresh snapper and prawns grilled over coconut husks right on the sandy shore.', type: 'Coastal & Seafood' },
      { name: 'Pisang Rai & Balinese Coffee', description: 'Sweet poached banana rolled in grated coconut paired with rich mountain roast.', type: 'Street Food & Sweets' },
    ],
    nearbySlugs: ['singapore', 'malaysia', 'thailand', 'maldives'],
    dayItinerary: {
      isPackageOutline: true,
      note: 'Customisable Bali Kuta–Ubud–Nusa Penida circuit. Hotels, villa upgrades, and flights confirmed during enquiry.',
      days: [
        {
          day: 1,
          title: 'Ngurah Rai Arrival & Jimbaran / Kuta Evening',
          placesCovered: 'Denpasar Airport · Kuta / Seminyak Coast',
          activities: [
            'Private airport greeting and transfer to coastal resort',
            'Evening seaside stroll along Seminyak or Jimbaran Bay',
          ],
          travelInfo: 'Private AC vehicle transfer',
          meals: 'Confirmed per package selection',
          overnight: 'Kuta / Seminyak',
          theme: 'coastal-palm',
        },
        {
          day: 2,
          title: 'Tanjung Benoa Watersports & Uluwatu Sunset',
          placesCovered: 'Tanjung Benoa · Padang Padang · Uluwatu Temple',
          activities: [
            'Morning coastal water sports at Tanjung Benoa',
            'Afternoon cliffside visit to Uluwatu Temple and sunset Kecak dance performance',
          ],
          travelInfo: 'Full-day private south Bali tour',
          meals: 'Breakfast if hotel-inclusive',
          overnight: 'Kuta / Seminyak',
          theme: 'island-cliff',
        },
        {
          day: 3,
          title: 'Kintamani Highland & Ubud Rice Terraces',
          placesCovered: 'Celuk Village · Tegalalang · Kintamani Volcano · Ubud',
          activities: [
            'Visit Balinese artisan villages, coffee plantations, and Tegalalang terraces',
            'Scenic lunch halt overlooking Mount Batur volcano and Lake Batur',
          ],
          travelInfo: 'Full-day highland private excursion',
          meals: 'Breakfast if hotel-inclusive',
          overnight: 'Ubud / Kuta',
          theme: 'tea-gardens',
        },
        {
          day: 4,
          title: 'Nusa Penida Island Day Cruise',
          placesCovered: 'Sanur Harbour · Kelingking Beach · Broken Beach · Angel’s Billabong',
          activities: [
            'Fast boat crossing from Sanur to Nusa Penida',
            'Guided island car tour across limestone cliffs and emerald bays',
          ],
          travelInfo: 'Fast boat + island private transport',
          meals: 'Local island lunch typically arranged per package',
          overnight: 'Bali',
          theme: 'tropical-lagoon',
        },
        {
          day: 5,
          title: 'Tanah Lot Morning / Departure',
          placesCovered: 'Ubud Markets / Tanah Lot · Airport Drop',
          activities: [
            'Last-minute souvenir shopping or Tanah Lot coastal visit (flight time permitting)',
            'Private transfer to Denpasar Airport',
          ],
          travelInfo: 'Airport drop transfer',
          meals: 'Breakfast per hotel plan',
          overnight: 'Departure',
          theme: 'island-cliff',
        },
      ],
    },
  },
  {
    slug: 'thailand',
    name: 'Thailand',
    stateOrRegion: 'South-East Asia',
    country: 'Thailand',
    scope: 'international',
    featured: true,
    heroImage: '/assets/aistudio/image_94da022e.png',
    scenicTheme: 'tropical-lagoon',
    paletteSeed: 8,
    tagline: 'Gilded Bangkok spires, Coral Island turquoise shallows, Krabi limestone karsts, and night markets.',
    overview:
      'Thailand pairs golden riverside temples and vibrant street markets in Bangkok with sunny coastal escapes in Pattaya, Phuket, and Krabi. Ideal for family holidays, group trips, and honeymoon escapes, Thailand offers convenient flight connections from Chennai, Bengaluru, and Hyderabad.',
    bestTime: 'November to March (cool, dry tropical sunshine)',
    suggestedDuration: '4 Nights / 5 Days or 5 Nights / 6 Days',
    indicativeBudgetInr: '₹28,000 – ₹58,000 per person excluding flights (indicative estimate, subject to confirmation)',
    categories: ['Beach Holidays', 'Family Holidays', 'Honeymoon', 'Cultural Experiences'],
    attractions: [
      { name: 'Coral Island (Koh Larn)', location: 'Off Pattaya', description: 'Speedboat getaway known for clear turquoise swimming coves and coral beaches.', theme: 'tropical-lagoon', image: '/assets/aistudio/image_c9525e66.png' },
      { name: 'Phi Phi & Krabi Limestone Islands', location: 'Andaman Coast', description: 'Towering karst cliffs rising from emerald lagoons and soft white sandbars.', theme: 'island-cliff', image: '/assets/aistudio/image_1dbf6045.png' },
      { name: 'Bangkok Golden Temple Circuit', location: 'Bangkok', description: 'Wat Traimit Golden Buddha and Wat Pho reclining marble sanctuaries.', theme: 'temple-gopuram', image: '/assets/aistudio/image_27cd4255.png' },
      { name: 'Chao Phraya River Dinner Cruise', location: 'Bangkok', description: 'Illuminated riverside landmarks viewed gently from an evening dining deck.', theme: 'city-skyline', image: '/assets/aistudio/image_4bcf7cf3.png' },
    ],
    thingsToDo: [
      { title: 'Coral Island Speedboat Excursion', category: 'Beach Holidays', detail: 'Morning boat ride from Pattaya pier for beach relaxation and water sports.' },
      { title: 'Safari World & Marine Park', category: 'Family Holidays', detail: 'Full-day drive-through wildlife reserve and family entertainment shows near Bangkok.' },
      { title: 'Four Islands Longtail Cruise', category: 'Cruise Holidays', detail: 'Island-hop Krabi’s Poda, Chicken, and Tup islands.' },
      { title: 'Floating & Night Market Walks', category: 'Shopping & Culture', detail: 'Explore vibrant crafts, tropical fruit stalls, and Bangkok’s riverside hubs.' },
    ],
    localFood: [
      { name: 'Pad Thai (Vegetarian / Tofu Option)', description: 'Tangy tamarind stir-fried rice noodles tossed with bean sprouts and crushed peanuts.', type: 'Vegetarian' },
      { name: 'Thai Green Curry & Jasmine Rice', description: 'Fragrant coconut curry infused with Thai basil, galangal, and kaffir lime.', type: 'Regional Specialty' },
      { name: 'Mango Sticky Rice', description: 'Sweet ripe tropical mango served over warm coconut-infused glutinous rice.', type: 'Street Food & Sweets' },
      { name: 'Tom Yum Coastal Soup', description: 'Aromatic lemongrass and lime broth available across Bangkok and Phuket.', type: 'Coastal & Seafood' },
    ],
    nearbySlugs: ['singapore', 'malaysia', 'bali', 'maldives'],
    dayItinerary: {
      isPackageOutline: true,
      note: 'Aligned with classic Bangkok–Pattaya and Phuket–Krabi holiday circuits. Hotels and flight timings confirmed on enquiry.',
      days: [
        {
          day: 1,
          title: 'Bangkok Arrival & Transfer to Pattaya',
          placesCovered: 'Suvarnabhumi Airport · Pattaya Beachfront',
          activities: [
            'Airport pickup and expressway transfer to Pattaya',
            'Evening leisure walk or optional Alcazar cabaret show',
          ],
          travelInfo: 'Approx. 2 hours highway transfer',
          meals: 'Confirmed per package selection',
          overnight: 'Pattaya',
          theme: 'coastal-palm',
          image: '/assets/aistudio/image_f73f65f3.png',
        },
        {
          day: 2,
          title: 'Coral Island Speedboat Tour',
          placesCovered: 'Koh Larn Coral Island · Pattaya Viewpoint',
          activities: [
            'Speedboat ride across Pattaya Bay to Coral Island white-sand coves',
            'Evening visit to Sanctuary of Truth or local beachfront night markets',
          ],
          travelInfo: 'Speedboat + local shuttle',
          meals: 'Breakfast & island lunch if package-inclusive',
          overnight: 'Pattaya',
          theme: 'tropical-lagoon',
          image: '/assets/aistudio/image_c9525e66.png',
        },
        {
          day: 3,
          title: 'Nong Nooch / Bangkok Temple Circuit',
          placesCovered: 'Bangkok · Golden Buddha · Marble Temple',
          activities: [
            'Return transfer to Bangkok with guided city temple tour',
            'Evening Chao Phraya riverfront cruise option',
          ],
          travelInfo: 'Approx. 2 hours transfer + city sightseeing',
          meals: 'Breakfast per hotel plan',
          overnight: 'Bangkok',
          theme: 'temple-gopuram',
          image: '/assets/aistudio/image_27cd4255.png',
        },
        {
          day: 4,
          title: 'Safari World & Marine Park / Shopping',
          placesCovered: 'Safari World · Pratunam / MBK',
          activities: [
            'Full-day family excursion to Safari World & Marine Park',
            'Evening free for shopping at Bangkok’s fashion arcades',
          ],
          travelInfo: 'Coach transfers included',
          meals: 'Breakfast + park lunch if selected',
          overnight: 'Bangkok',
          theme: 'city-skyline',
          image: '/assets/aistudio/image_c5737116.png',
        },
        {
          day: 5,
          title: 'Bangkok Departure',
          placesCovered: 'Bangkok Airport Drop',
          activities: [
            'Check-out and scheduled transfer to airport for flight home',
          ],
          travelInfo: 'Airport transfer',
          meals: 'Breakfast per hotel plan',
          overnight: 'Departure',
          theme: 'city-skyline',
          image: '/assets/aistudio/image_4bcf7cf3.png',
        },
      ],
    },
  },
  {
    slug: 'dubai',
    name: 'Dubai',
    stateOrRegion: 'United Arab Emirates',
    country: 'UAE',
    scope: 'international',
    featured: true,
    heroImage: '/assets/aistudio/image_f49b3343.png',
    scenicTheme: 'desert-palace',
    paletteSeed: 9,
    tagline: 'Record-setting architectural skylines, golden Arabian desert dunes, and Dhow Marina evenings.',
    overview:
      'A short direct flight from South Indian hubs, Dubai seamlessly fuses dramatic modern marvels—Burj Khalifa, Museum of the Future, Palm Jumeirah—with golden desert safaris, traditional gold and spice souks along Dubai Creek, and world-class family entertainment parks.',
    bestTime: 'November to March (warm winter sun and outdoor festivals)',
    suggestedDuration: '4 Nights / 5 Days',
    indicativeBudgetInr: '₹48,000 – ₹88,000 per person excluding flights (indicative estimate, subject to confirmation)',
    categories: ['Family Holidays', 'Honeymoon', 'Adventure', 'Cruise Holidays'],
    attractions: [
      { name: 'Burj Khalifa At The Top & Dubai Mall', location: 'Downtown Dubai', description: 'Panoramic 124th/125th-floor skyline vistas paired with choreographed fountain shows.', theme: 'city-skyline', image: dubai4n5dBurjKhalifaImg },
      { name: 'Red Dunes Desert Safari', location: 'Lahbab Desert', description: 'Golden evening dune drives, camel rides, henna art, and open-air Bedouin camp dinners.', theme: 'desert-palace', image: '/assets/aistudio/image_79de9836.png' },
      { name: 'Museum of the Future & Dubai Frame', location: 'Sheikh Zayed Road', description: 'Architectural icons bridging historic Deira districts with futuristic skyscrapers.', theme: 'city-skyline', image: '/assets/aistudio/image_939e82a5.png' },
      { name: 'Dubai Marina Dhow Cruise', location: 'Dubai Marina', description: 'Gentle two-hour wooden dhow dinner voyage beneath illuminated waterfront towers.', theme: 'coastal-palm', image: '/assets/aistudio/image_cdcc049b.png' },
      { name: 'Dubai Creek, Gold & Spice Souk', location: 'Deira & Al Fahidi', description: 'Traditional wooden abra creek crossings past historic wind-tower quarters into vibrant spice and gold markets.', theme: 'heritage-ruins', image: '/assets/aistudio/image_e1254bc4.png' },
    ],
    thingsToDo: [
      { title: 'Evening Desert Safari & BBQ Dinner', category: 'Adventure', detail: '4x4 dune bashing followed by Tanoura and cultural performances under desert stars.' },
      { title: 'Abu Dhabi Grand Mosque Day Tour', category: 'Cultural Experiences', detail: 'Visit Sheikh Zayed Grand Mosque’s white marble domes and Yas Island.' },
      { title: 'Gold & Spice Souk Abra Crossing', category: 'Shopping & Culture', detail: 'Cross Dubai Creek by traditional wooden abra boat into bustling heritage markets.' },
      { title: 'Miracle Garden & Global Village', category: 'Family Holidays', detail: 'Seasonal open-air floral sculptures and international cultural pavilions.' },
    ],
    localFood: [
      { name: 'Mezze Platters, Hummus & Falafel', description: 'Fresh warm pita paired with creamy tahini chickpeas, tabbouleh, and crisp falafel.', type: 'Vegetarian' },
      { name: 'Kunafa & Emirati Dates', description: 'Warm spun-pastry dessert soaked in orange-blossom syrup and stuffed medjool dates.', type: 'Street Food & Sweets' },
      { name: 'Al Fahidi Shawarma & Grills', description: 'Aromatic Middle Eastern street wraps and charcoal-grilled platters.', type: 'Regional Specialty' },
      { name: 'Indian & Vegetarian Fine Dining', description: 'Extensive pure-vegetarian and South Indian dining options across Bur Dubai & Karama.', type: 'Vegetarian' },
    ],
    nearbySlugs: ['maldives', 'singapore', 'sri-lanka', 'jaipur'],
  },
  {
    slug: 'maldives',
    name: 'Maldives',
    stateOrRegion: 'Indian Ocean',
    country: 'Maldives',
    scope: 'international',
    featured: true,
    heroImage: maldivesLagoonVillasImg,
    scenicTheme: 'tropical-lagoon',
    paletteSeed: 10,
    tagline: 'Turquoise coral atolls, overwater timber villas, bioluminescent shores, and serene lagoon calm.',
    overview:
      'Scattered across 26 natural ring-shaped coral atolls south-west of India, the Maldives offers unmatched island privacy. Just a short flight from Bengaluru, Kochi, or Chennai, visitors step straight from Malé airport onto speedboats or seaplanes bound for translucent reef lagoons.',
    bestTime: 'November to April (calm azure waters and clear blue skies)',
    suggestedDuration: '3 Nights / 4 Days or 4 Nights / 5 Days',
    indicativeBudgetInr: '₹55,000 – ₹1,45,000 per person excluding flights (indicative estimate, subject to confirmation)',
    categories: ['Honeymoon', 'Beach Holidays', 'Cruise Holidays'],
    attractions: [
      { name: 'Overwater & Beach Island Resorts', location: 'North & South Malé Atolls', description: 'Direct lagoon deck access surrounded by thriving house reefs and gentle rays.', theme: 'tropical-lagoon', image: maldivesWaterVillaImg },
      { name: 'Sandbank Private Picnic Lagoons', location: 'Outer Reefs', description: 'Tidal white-sand islets encircled 360 degrees by clear turquoise waters.', theme: 'coastal-palm', image: maldivesLagoonVillasImg },
      { name: 'Banana Reef & Coral Gardens', location: 'North Malé Atoll', description: 'Vibrant snorkelling and beginner diving sites rich in parrotfish and sea turtles.', theme: 'tropical-lagoon', image: maldivesReefFishImg },
      { name: 'Sunset Dolphin Cruise', location: 'Open Atoll Channels', description: 'Evening dhoni sail watching spinner dolphins glide across golden horizon swells.', theme: 'island-cliff', image: maldivesSunsetDhoniImg },
    ],
    thingsToDo: [
      { title: 'House Reef Snorkelling', category: 'Adventure', detail: 'Swim directly off lagoon steps over living coral gardens.' },
      { title: 'Sunset Dhoni Boat Ride', category: 'Honeymoon', detail: 'Quiet twilight sail across calm equatorial Indian Ocean swells.' },
      { title: 'Kayaking & Paddleboarding', category: 'Beach Holidays', detail: 'Explore glass-clear shallow lagoons at your own unhurried pace.' },
      { title: 'Overwater Spa Rituals', category: 'Honeymoon', detail: 'Unwind to ocean waves beneath glass-floor treatment pavilions.' },
    ],
    localFood: [
      { name: 'Mas Huni & Roshi', description: 'Traditional Maldivian coastal breakfast blending coconut, onion, lime, and flatbread.', type: 'Coastal & Seafood' },
      { name: 'Island Resort Vegetarian & Indian Menus', description: 'Most resorts feature dedicated vegetarian, Jain, and South Indian chef selections.', type: 'Vegetarian' },
      { name: 'Fresh Reef Grill & Tropical Fruits', description: 'Grilled ocean catch, mango, papaya, and chilled coconut.', type: 'Coastal & Seafood' },
      { name: 'Hedhikaa Savoury Bites', description: 'Evening coconut-and-lentil short eats served with spiced black tea.', type: 'Street Food & Sweets' },
    ],
    nearbySlugs: ['sri-lanka', 'lakshadweep', 'bali', 'dubai'],
  },
  {
    slug: 'malaysia',
    name: 'Malaysia',
    stateOrRegion: 'South-East Asia',
    country: 'Malaysia',
    scope: 'international',
    featured: true,
    heroImage: malaysiaKlFountainImg,
    scenicTheme: 'city-skyline',
    paletteSeed: 11,
    tagline: 'Petronas twin towers, Batu Caves limestone steps, misty Genting highlands, and Penang heritage.',
    overview:
      'Malaysia seamlessly pairs cosmopolitan Kuala Lumpur and the cool hill retreat of Genting Highlands with sacred limestone caves at Batu, historic Melaka straits architecture, and lush rainforest islands like Langkawi. Easily combined with Singapore for a rich two-country holiday.',
    bestTime: 'December to April & June to August',
    suggestedDuration: '4 Nights / 5 Days',
    indicativeBudgetInr: '₹32,000 – ₹62,000 per person excluding flights (indicative estimate, subject to confirmation)',
    categories: ['Family Holidays', 'Cultural Experiences', 'Hill Stations'],
    attractions: [
      { name: 'Petronas Twin Towers & KLCC', location: 'Kuala Lumpur', description: 'Iconic steel-and-glass spires framed by landscaped city parklands and skybridge vistas.', theme: 'city-skyline', image: malaysiaKlTowersImg },
      { name: 'Batu Caves Murugan Shrine', location: 'Gombak', description: '272 vibrant steps ascending into soaring cathedral-like limestone caverns.', theme: 'temple-gopuram', image: malaysiaBatuCavesImg },
      { name: 'Genting Highlands & Awana SkyWay', location: 'Pahang Hills', description: 'Cool mountain-top resort complex reached via glass-floor rainforest cable car.', theme: 'eastern-ghats', image: gentingSkywayGondolaImg },
      { name: 'Putrajaya Pink Mosque & Lake', location: 'Putrajaya', description: 'Graceful lakeside boulevard architecture between airport and central KL.', theme: 'heritage-ruins', image: putrajayaPinkMosqueImg },
    ],
    thingsToDo: [
      { title: 'Awana SkyWay Cable Car Ride', category: 'Hill Stations', detail: 'Glide above 130-million-year-old rainforest canopies up to Genting Highlands.' },
      { title: 'Kuala Lumpur Heritage & Tower Tour', category: 'Sightseeing', detail: 'Explore Merdeka Square, King’s Palace gates, and KL Tower observation deck.' },
      { title: 'Sunway Lagoon Theme Park', category: 'Family Holidays', detail: 'Full-day water and adventure park zones ideal for families with children.' },
      { title: 'Brickfields Little India & Central Market', category: 'Shopping & Culture', detail: 'Browse batik textiles, pewter crafts, and authentic Malaysian banana-leaf restaurants.' },
    ],
    localFood: [
      { name: 'Roti Canai & Teh Tarik', description: 'Crisp hand-tossed flatbread served with fragrant lentil dhal and pulled milk tea.', type: 'Vegetarian' },
      { name: 'Nasi Lemak', description: 'Coconut-steamed fragrant rice paired with crispy anchovies, peanuts, and sambal.', type: 'Regional Specialty' },
      { name: 'Banana Leaf Vegetarian Meals', description: 'Brickfields is renowned for traditional South Indian and Malaysian vegetarian platters.', type: 'Vegetarian' },
      { name: 'Cendol Coconut Dessert', description: 'Shaved ice sweetened with palm sugar, pandan jelly, and coconut milk.', type: 'Street Food & Sweets' },
    ],
    nearbySlugs: ['singapore', 'thailand', 'bali', 'sri-lanka'],
  },
  {
    slug: 'nepal',
    name: 'Nepal',
    stateOrRegion: 'Himalayas',
    country: 'Nepal',
    scope: 'international',
    featured: true,
    heroImage: nepalDestinationHeroImg,
    scenicTheme: 'himalayan-peaks',
    paletteSeed: 12,
    tagline: 'Kathmandu Valley stupas, Phewa Lake Annapurna reflections, Pashupatinath, and Chitwan wildlife.',
    overview:
      'Nestled along the spine of the high Himalayas, Nepal welcomes Indian travellers with effortless warmth, deep spiritual kinship at Pashupatinath and Lumbini, intricate Newari brick squares in Kathmandu, and unforgettable Annapurna sunrise views over Pokhara’s serene Phewa Lake.',
    bestTime: 'September to December & March to May (crystal-clear Himalayan peaks)',
    suggestedDuration: '4 Nights / 5 Days or 5 Nights / 6 Days',
    indicativeBudgetInr: '₹24,000 – ₹48,000 per person excluding flights (indicative estimate, subject to confirmation)',
    categories: ['Temple Tours', 'Hill Stations', 'Adventure', 'Cultural Experiences'],
    attractions: [
      { name: 'Pashupatinath & Boudhanath', location: 'Kathmandu', description: 'Sacred Bagmati river temple complex and monumental Tibetan-style peace stupa.', theme: 'temple-gopuram', image: nepalPashupatinathImg },
      { name: 'Pokhara Phewa Lake & Sarangkot', location: 'Pokhara', description: 'Mirror-still alpine lake reflecting Machhapuchhre and dawn views across Annapurna.', theme: 'alpine-lake', image: nepalPokharaPhewaLakeImg },
      { name: 'Patan & Bhaktapur Durbar Squares', location: 'Kathmandu Valley', description: 'Masterworks of carved timber balconies, pagoda roofs, and stone courtyards.', theme: 'heritage-ruins', image: nepalDurbarSquareImg },
      { name: 'Swayambhunath Stupa (Monkey Temple)', location: 'Kathmandu', description: 'Hilltop golden-spired stupa draped in prayer flags with sweeping panoramic views across Kathmandu Valley.', theme: 'temple-gopuram', image: nepalSwayambhunathImg },
      { name: 'Chitwan National Park', location: 'Terai Plains', description: 'Lush sal forest reserve renowned for river canoeing and one-horned rhinos.', theme: 'waterfall-mist', image: nepalChitwanImg },
    ],
    thingsToDo: [
      { title: 'Sarangkot Himalayan Sunrise', category: 'Hill Stations', detail: 'Watch first golden light sweep across Annapurna and Dhaulagiri massifs.' },
      { title: 'Phewa Lake Wooden Boat Row', category: 'Family Holidays', detail: 'Cross calm waters to Barahi Island Temple beneath mountain ridges.' },
      { title: 'Muktinath / Pashupatinath Pilgrimage', category: 'Temple Tours', detail: 'Thoughtfully paced spiritual travel connecting sacred Himalayan shrines.' },
      { title: 'Thamel & Patan Craft Shopping', category: 'Shopping & Culture', detail: 'Browse pashmina shawls, singing bowls, and Himalayan handicrafts.' },
    ],
    localFood: [
      { name: 'Nepali Dal Bhat Tarkari', description: 'Wholesome Himalayan platter of steamed rice, spiced lentils, seasonal greens, and pickles.', type: 'Vegetarian' },
      { name: 'Steamed Vegetable & Paneer Momos', description: 'Hand-pleated mountain dumplings paired with roasted tomato-sesame chutney.', type: 'Street Food & Sweets' },
      { name: 'Sel Roti', description: 'Crisp ring-shaped sweet rice bread prepared fresh in morning markets.', type: 'Street Food & Sweets' },
      { name: 'Newari Samay Baji & Thukpa', description: 'Warm noodle broths and traditional valley festive platters.', type: 'Regional Specialty' },
    ],
    nearbySlugs: ['darjeeling', 'sikkim', 'varanasi', 'ladakh'],
  },
  {
    slug: 'sri-lanka',
    name: 'Sri Lanka',
    stateOrRegion: 'South Asia',
    country: 'Sri Lanka',
    scope: 'international',
    featured: true,
    scenicTheme: 'tea-gardens',
    heroImage: srilankaDestinationHeroImg,
    paletteSeed: 13,
    tagline: 'Ramayana heritage trails, misty Nuwara Eliya tea hills, ancient rock fortresses, and golden shores.',
    overview:
      'Just across the Palk Strait from South India, Sri Lanka packs extraordinary geographic variety into short scenic drives: sacred Kandy and Ramayana trail shrines, misty Nuwara Eliya highland tea estates, the dramatic Sigiriya rock citadel, and historic coastal Galle Fort.',
    bestTime: 'December to April (West/South & Hills) and May to September (East Coast)',
    suggestedDuration: '5 Nights / 6 Days',
    indicativeBudgetInr: '₹34,000 – ₹64,000 per person excluding flights (indicative estimate, subject to confirmation)',
    categories: ['Cultural Experiences', 'Temple Tours', 'Hill Stations', 'Family Holidays'],
    attractions: [
      { name: 'Temple of the Tooth & Kandy Lake', location: 'Kandy', description: 'Sacred hillside heritage city preserving centuries of royal Kandyan tradition.', theme: 'temple-gopuram', image: srilankaKandyToothImg },
      { name: 'Nuwara Eliya & Nine Arch Bridge', location: 'Central Highlands', description: 'Cool tea-covered mountains, waterfalls, and iconic highland train viaducts.', theme: 'tea-gardens', image: srilankaNuwaraEliyaImg },
      { name: 'Sigiriya Lion Rock Fortress', location: 'Matale District', description: '5th-century sky citadel rising dramatically above surrounding emerald forests.', theme: 'heritage-ruins', image: srilankaSigiriyaRockImg },
      { name: 'Bentota & Galle Dutch Fort', location: 'Southern Coast', description: 'Historic ramparts overlooking coral bays and peaceful river lagoons.', theme: 'coastal-palm', image: srilankaBentotaImg },
    ],
    thingsToDo: [
      { title: 'Kandy to Ella Scenic Train', category: 'Hill Stations', detail: 'Roll gently past cascading waterfalls and emerald Ceylon tea terraces.' },
      { title: 'Ramayana Heritage Trail', category: 'Temple Tours', detail: 'Visit Seetha Amman Temple, Ashok Vatika gardens, and Munneswaram.' },
      { title: 'Pinnawala & Yala / Minneriya Safari', category: 'Adventure', detail: 'Spot Asian elephant herds in lush national park grasslands.' },
      { title: 'Ceylon Tea Estate Tasting', category: 'Cultural Experiences', detail: 'Tour century-old hillside tea factories and sample highland silver tips.' },
    ],
    localFood: [
      { name: 'Sri Lankan Rice & Coconut Curries', description: 'Fragrant red rice served with mild lentil dhal, jackfruit curry, and coconut sambol.', type: 'Vegetarian' },
      { name: 'Hoppers (Appa) & String Hoppers', description: 'Crisp bowl-shaped rice pancakes paired with spiced coconut-onion relish.', type: 'Regional Specialty' },
      { name: 'Kottu Roti', description: 'Lively evening street favourite of chopped flatbread tossed with vegetables and spices.', type: 'Street Food & Sweets' },
      { name: 'Ceylon Highland Tea & Curd', description: 'Clay-pot buffalo curd drizzled with rich kithul palm treacle.', type: 'Street Food & Sweets' },
    ],
    nearbySlugs: ['rameswaram', 'maldives', 'kanyakumari', 'singapore'],
  },
  {
    slug: 'vietnam',
    name: 'Vietnam',
    stateOrRegion: 'South-East Asia',
    country: 'Vietnam',
    scope: 'international',
    featured: true,
    isOverviewOnly: true,
    heroImage: vietnamHeroImg,
    scenicTheme: 'tropical-lagoon',
    paletteSeed: 14,
    tagline: 'Emerald Ha Long Bay karsts, lantern-lit Hoi An riverside lanes, misty limestone valleys, and timeless cultural heritage.',
    overview:
      'Vietnam weaves dramatic natural landscapes with centuries of living heritage—from the limestone islets of Ha Long Bay and emerald river valleys of Ninh Binh to the glowing silk lanterns of Hoi An and the vibrant street-life rhythms of its historic quarters. Every region unfolds its own distinct scenery, architecture, and warm local hospitality.',
    bestTime: 'October to April (pleasant, generally dry conditions across many regions)',
    categories: ['Cultural Experiences', 'Family Holidays', 'Honeymoon', 'Cruise Holidays'],
    attractions: [
      {
        name: 'Ha Long Bay',
        location: 'Northern Vietnam',
        description: 'Emerald coastal waters dotted with towering limestone karst islands and traditional wooden sailing vessels.',
        theme: 'tropical-lagoon',
        image: vietnamHeroImg,
      },
      {
        name: 'Hoi An Ancient Town',
        location: 'Central Vietnam',
        description: 'Riverside heritage town admired for ochre shophouses, curved tiled roofs, and glowing evening silk lanterns.',
        theme: 'heritage-ruins',
        image: vietnamHoiAnImg,
      },
      {
        name: 'Ninh Binh & Tam Coc',
        location: 'Red River Delta',
        description: 'Tranquil waterways winding between vibrant green rice paddies and steep limestone peaks.',
        theme: 'eastern-ghats',
        image: vietnamNinhBinhImg,
      },
    ],
    thingsToDo: [
      {
        title: 'Scenic Bay Cruising',
        category: 'Cruise Holidays',
        detail: 'Sail past dramatic limestone formations across calm turquoise waters in northern Vietnam.',
      },
      {
        title: 'Lantern-Lit Heritage Walks',
        category: 'Cultural Experiences',
        detail: 'Explore riverside promenades, traditional shophouses, and evening lantern reflections in Hoi An.',
      },
      {
        title: 'Traditional Sampan River Rides',
        category: 'Nature & Scenery',
        detail: 'Drift quietly along emerald valley rivers framed by rice terraces and karst cliffs in Ninh Binh.',
      },
      {
        title: 'Historic Quarter & Café Culture',
        category: 'Local Life',
        detail: 'Experience bustling artisan lanes, heritage architecture, and Vietnam’s celebrated café traditions.',
      },
    ],
    travelHighlights: [
      {
        title: 'Dramatic Coastal & Inland Contrasts',
        detail: 'Move effortlessly from towering limestone sea bays to serene inland river valleys and historic ports.',
      },
      {
        title: 'Timeless Architectural Charm',
        detail: 'Well-preserved trading towns, ornate pagodas, and leafy heritage boulevards throughout the country.',
      },
      {
        title: 'Rich Artisan & Cultural Identity',
        detail: 'Handcrafted silk lanterns, woven textiles, lacquerware, and vibrant riverside community life.',
      },
      {
        title: 'Tailored to Your Pace',
        detail: 'Plan a relaxed cultural escape, family holiday, or scenic coastal journey directly with VK Travels.',
      },
    ],
    localFood: [],
    nearbySlugs: ['thailand', 'singapore', 'malaysia', 'bali'],
  },
  {
    slug: 'europe',
    name: 'Europe',
    stateOrRegion: 'Multi-Country Continental Collection',
    country: 'Europe',
    scope: 'international',
    featured: true,
    isOverviewOnly: true,
    heroImage: europeHeroImg,
    scenicTheme: 'alpine-lake',
    paletteSeed: 15,
    tagline: 'Snow-dusted Swiss Alpine lakes, timeless Parisian boulevards, Venetian canals, and centuries of art and architecture.',
    overview:
      'Europe brings together extraordinary cultural richness and iconic scenery across close-knit countries—from snow-capped Swiss Alpine peaks reflected in turquoise glacial lakes to the grand stone bridges of Paris and the historic waterways of Venice. Whether drawn to museums, scenic rail routes, or charming old-town squares, every region offers unforgettable character.',
    bestTime: 'April to October (bright spring blossoms, sunny summer days, and golden autumn hues)',
    categories: ['Cultural Experiences', 'Family Holidays', 'Honeymoon', 'Hill Stations'],
    attractions: [
      {
        name: 'Swiss Alps & Glacial Lakes',
        location: 'Switzerland',
        description: 'Sweeping alpine ridges, emerald lakeside meadows, and picturesque chalet villages set beside mirror-clear water.',
        theme: 'alpine-lake',
        image: europeHeroImg,
      },
      {
        name: 'Paris & the Seine',
        location: 'France',
        description: 'Tree-lined riverside promenades, elegant arched bridges, Haussmann avenues, and the iconic Eiffel Tower skyline.',
        theme: 'city-skyline',
        image: europeParisImg,
      },
      {
        name: 'Venice Grand Canal',
        location: 'Italy',
        description: 'Historic terracotta palazzos, ornate stone bridges, and classic wooden gondolas gliding across shimmering canals.',
        theme: 'coastal-palm',
        image: europeVeniceImg,
      },
    ],
    thingsToDo: [
      {
        title: 'Alpine Lakes & Mountain Vistas',
        category: 'Hill Stations',
        detail: 'Take in crisp mountain air, lakeside walks, and sweeping views of snow-dusted European peaks.',
      },
      {
        title: 'Art, Museums & Grand Boulevards',
        category: 'Cultural Experiences',
        detail: 'Stroll celebrated avenues, historic squares, and world-renowned architectural landmarks.',
      },
      {
        title: 'Canal & Riverfront Cruising',
        category: 'Scenery & Leisure',
        detail: 'See iconic European skylines and heritage facades from the calm perspective of the water.',
      },
      {
        title: 'Charming Old Towns & Scenic Rail',
        category: 'Discovery',
        detail: 'Connect historic cities and alpine villages smoothly while enjoying timeless European café culture.',
      },
    ],
    travelHighlights: [
      {
        title: 'Alpine Peaks to Canal Cities',
        detail: 'Combine dramatic mountain landscapes with romantic riverfront capitals and historic coastal towns.',
      },
      {
        title: 'Centuries of Living Architecture',
        detail: 'Discover Gothic spires, Renaissance bridges, classical boulevards, and picturesque lakeside villages.',
      },
      {
        title: 'Seamless Multi-Country Diversity',
        detail: 'Experience distinct languages, traditions, and visual landscapes within easy regional reach.',
      },
      {
        title: 'Designed Around Your Interests',
        detail: 'Speak with VK Travels to shape a personalised European journey around your preferred regions and season.',
      },
    ],
    localFood: [],
    nearbySlugs: ['dubai', 'maldives', 'singapore', 'thailand'],
  },
  {
    slug: 'goa',
    name: 'Goa',
    stateOrRegion: 'Goa',
    country: 'India',
    scope: 'domestic',
    featured: true,
    scenicTheme: 'coastal-palm',
    heroImage: goaBeachCoastImg,
    paletteSeed: 49,
    tagline: 'Palm-lined Arabian Sea beaches, Portuguese forts, Old Goa churches, and Mandovi riverfront evenings.',
    overview:
      'Goa blends sun-washed North Goa beaches—Calangute, Baga, Candolim, Anjuna, and Vagator—with South Goa’s heritage landmarks including Fort Aguada, Sinquerim Beach, Shree Manguesh Temple, Old Goa Churches, Dona Paula, Panjim, and Miramar Beach.',
    bestTime: 'November to February',
    suggestedDuration: '2 Nights / 3 Days or 3 Nights / 4 Days',
    indicativeBudgetInr: 'Price on Enquiry',
    categories: ['Beach Holidays', 'Honeymoon', 'Family Holidays', 'Weekend Getaways'],
    attractions: [
      {
        name: 'North Goa Beaches',
        location: 'Calangute · Baga · Candolim · Anjuna · Vagator',
        description: 'Classic coastal stretch known for golden sands, sea breezes, and vibrant sunset views.',
        theme: 'coastal-palm',
        image: goaBeachCoastImg,
      },
      {
        name: 'Fort Aguada & Old Goa Churches',
        location: 'North & South Goa',
        description: 'Historic laterite sea ramparts paired with whitewashed colonial heritage churches and temple stops.',
        theme: 'heritage-ruins',
        image: goaFortAguadaChurchImg,
      },
      {
        name: 'Dona Paula, Panjim & Miramar Beach',
        location: 'Central Goa',
        description: 'Bay viewpoints, local shopping lanes in Panjim, and relaxing evening strolls along Miramar Beach.',
        theme: 'coastal-palm',
        image: goaBeachCoastImg,
      },
    ],
    thingsToDo: [
      { title: 'North Goa Beach Hopping', category: 'Beach Holidays', detail: 'Cover Calangute, Baga, Candolim, Anjuna, and Vagator in a single coastal drive.' },
      { title: 'South Goa Heritage Circuit', category: 'Cultural Experiences', detail: 'Visit Fort Aguada, Shree Manguesh Temple, Old Goa Churches, and Dona Paula.' },
      { title: 'Mandovi River Cruise (Optional)', category: 'Cruise Holidays', detail: 'Evening riverfront cruise available at extra cost during South Goa sightseeing.' },
    ],
    localFood: [
      { name: 'Goan Coastal Curry & Rice', description: 'Fragrant coconut-based coastal curries and freshly prepared regional staples.', type: 'Coastal & Seafood' },
      { name: 'Bebinca & Local Bakery Treats', description: 'Traditional layered Goan sweets and warm morning snacks from Panjim bakeries.', type: 'Street Food & Sweets' },
    ],
    nearbySlugs: ['pondicherry', 'andaman', 'delhi-agra'],
  },
  {
    slug: 'delhi-agra',
    name: 'Delhi & Agra',
    stateOrRegion: 'Delhi & Uttar Pradesh',
    country: 'India',
    scope: 'domestic',
    featured: true,
    scenicTheme: 'heritage-ruins',
    heroImage: delhiAgraTajImg,
    paletteSeed: 50,
    tagline: 'Monumental avenues of New Delhi, the marble splendour of the Taj Mahal, and sacred Mathura–Vrindavan.',
    overview:
      'VK Travels’ Delhi & Agra circuit connects the historic forts and boulevards of India’s capital—Red Fort, India Gate, Rajpath, Qutub Minar, and Akshardham Temple—with Agra’s Taj Mahal, Agra Fort, Tomb of Itimad-ud-Daulah, and sacred temples in Mathura and Vrindavan.',
    bestTime: 'October to March',
    suggestedDuration: '2 Nights / 3 Days',
    indicativeBudgetInr: 'Price on Enquiry',
    categories: ['Family Holidays', 'Cultural Experiences', 'Weekend Getaways'],
    attractions: [
      {
        name: 'Taj Mahal & Taj Nature Walk',
        location: 'Agra',
        description: 'Iconic white marble mausoleum and peaceful morning nature trail views (closed on Fridays).',
        theme: 'heritage-ruins',
        image: delhiAgraTajImg,
      },
      {
        name: 'Red Fort & New Delhi Landmarks',
        location: 'Delhi',
        description: 'Red sandstone Mughal citadel alongside India Gate, Rajpath, Qutub Minar, and Akshardham Temple.',
        theme: 'heritage-ruins',
        image: delhiRedFortGateImg,
      },
      {
        name: 'Agra Fort, Mathura & Vrindavan',
        location: 'Agra & Mathura',
        description: 'Historic riverfront fort paired with darshan at Sri Krishna Janmasthan and Vrindavan temples.',
        theme: 'temple-gopuram',
        image: delhiAgraTajImg,
      },
    ],
    thingsToDo: [
      { title: 'Capital Monument Tour', category: 'Cultural Experiences', detail: 'Explore Red Fort, India Gate, Rajpath, Qutub Minar, and Akshardham Temple in a private A/C sedan.' },
      { title: 'Agra Heritage Circuit', category: 'Sightseeing', detail: 'Visit the Taj Mahal, Agra Fort, Tomb of Itimad-ud-Daulah, and Taj Nature Walk.' },
      { title: 'Mathura & Vrindavan Darshan', category: 'Temple Tours', detail: 'Stop for temple darshan en route back toward Delhi Airport.' },
    ],
    localFood: [
      { name: 'Agra Petha', description: 'Classic translucent sweet speciality prepared across historic Agra sweet shops.', type: 'Street Food & Sweets' },
      { name: 'North Indian Vegetarian Thali', description: 'Hearty regional breads, lentils, and seasonal curries widely available along the route.', type: 'Vegetarian' },
    ],
    nearbySlugs: ['jaipur', 'varanasi', 'kullu-manali'],
  },
  {
    slug: 'leh-ladakh',
    name: 'Leh & Ladakh',
    stateOrRegion: 'Ladakh',
    country: 'India',
    scope: 'domestic',
    featured: true,
    scenicTheme: 'himalayan-peaks',
    heroImage: lehLadakhStupaImg,
    paletteSeed: 51,
    tagline: 'High-altitude Buddhist monasteries, Sham Valley, Magnetic Hill, and Khardung La Pass at 18,379 ft.',
    overview:
      'Set high in the trans-Himalayan cold desert, Leh & Ladakh pairs crisp mountain air and tranquil cliffside gompas—Spituk Monastery and Shanti Stupa—with dramatic road journeys through Sham Valley, Magnetic Hill, Gurudwara Pathar Sahib, Hall of Fame, and Khardung La Pass.',
    bestTime: 'May to September',
    suggestedDuration: '3 Nights / 4 Days',
    indicativeBudgetInr: 'Price on Enquiry',
    categories: ['Adventure', 'Cultural Experiences', 'Hill Stations'],
    attractions: [
      {
        name: 'Shanti Stupa & Spituk Monastery',
        location: 'Leh',
        description: 'Hilltop whitewashed Buddhist stupa and historic monastery overlooking the Indus Valley.',
        theme: 'himalayan-peaks',
        image: lehLadakhStupaImg,
      },
      {
        name: 'Khardung La Pass (18,379 ft)',
        location: 'North of Leh',
        description: 'Among the world’s highest motorable passes, serving as the dramatic gateway to Nubra and Shyok valleys.',
        theme: 'himalayan-peaks',
        image: ladakhKhardungLaImg,
      },
      {
        name: 'Magnetic Hill & Sham Valley',
        location: 'Leh–Kargil Highway',
        description: 'Iconic optical-illusion road stretch alongside Gurudwara Pathar Sahib and the Hall of Fame.',
        theme: 'himalayan-peaks',
        image: lehLadakhStupaImg,
      },
    ],
    thingsToDo: [
      { title: 'Acclimatization & Valley Rest', category: 'Wellness', detail: 'Take Day 1 gently in Leh to adjust comfortably to the high altitude.' },
      { title: 'Sham Valley & Monasteries', category: 'Cultural Experiences', detail: 'Explore Magnetic Hill, Gurudwara Pathar Sahib, Hall of Fame, Spituk Monastery, and Shanti Stupa.' },
      { title: 'Khardung La Day Drive', category: 'Adventure', detail: 'Ascend to 18,379 ft for vast panoramic Himalayan views.' },
    ],
    localFood: [
      { name: 'Thukpa & Momos', description: 'Warm Himalayan noodle soup and steamed dumplings ideal for cool mountain evenings.', type: 'Regional Specialty' },
      { name: 'Ladakhi Butter Tea & Apricot Treats', description: 'Traditional high-altitude warm tea and local orchard apricots.', type: 'Regional Specialty' },
    ],
    nearbySlugs: ['kashmir', 'kullu-manali', 'pangong-lake'],
  },
  {
    slug: 'kullu-manali',
    name: 'Kullu Manali',
    stateOrRegion: 'Himachal Pradesh',
    country: 'India',
    scope: 'domestic',
    featured: true,
    scenicTheme: 'himalayan-peaks',
    heroImage: kulluManaliValleyImg,
    paletteSeed: 52,
    tagline: 'Cedar-clad valleys, Solang alpine slopes, Manikaran hot springs, and colonial Shimla–Kufri ridges.',
    overview:
      'VK Travels’ Himachal packages link Manali, Kullu Valley, Manikaran, and colonial Shimla & Kufri—combining ancient forest temples like Hadimba Devi, Vashisht hot springs, Solang Valley mountain views, Pandoh Dam, Kullu Shawl Industry, and heritage Mall Road strolls.',
    bestTime: 'March to June & October to February (snow season in winter)',
    suggestedDuration: '4 Nights / 5 Days or 5 Nights / 6 Days',
    indicativeBudgetInr: 'Price on Enquiry',
    categories: ['Family Holidays', 'Honeymoon', 'Hill Stations', 'Adventure'],
    attractions: [
      {
        name: 'Manali, Hadimba Temple & Vashisht',
        location: 'Manali',
        description: '460-year-old cedar forest temple, Tibetan Monastery, Van Vihar, Mall Road, and natural hot sulphur springs.',
        theme: 'himalayan-peaks',
        image: kulluManaliValleyImg,
      },
      {
        name: 'Shimla, Kufri & The Ridge',
        location: 'Shimla',
        description: 'Hill-station promenade with Christ Church, Jakhu Temple, Lakkar Bazar, Green Valley, and Kufri.',
        theme: 'himalayan-peaks',
        image: shimlaSolangValleyImg,
      },
      {
        name: 'Solang Valley & Kullu–Manikaran',
        location: 'Kullu Valley',
        description: 'High-mountain meadow adventure hub paired with Manikaran Gurudwara hot pool and Kullu shawl weaving.',
        theme: 'alpine-lake',
        image: kulluManaliValleyImg,
      },
    ],
    thingsToDo: [
      { title: 'Solang Valley Excursion', category: 'Adventure', detail: 'Enjoy snow/alpine panoramas with optional paragliding, zorbing, ropeway, or skiing at own cost.' },
      { title: 'Kullu & Manikaran Circuit', category: 'Cultural Experiences', detail: 'Visit Raghunath Temple, Kulant Pith, Manikaran Gurudwara, and the Kullu Shawl Factory.' },
      { title: 'Shimla Mall Road & Kufri', category: 'Family Holidays', detail: 'Pair Manali with colonial Shimla landmarks, Jakhu Temple, and Kufri viewpoints.' },
    ],
    localFood: [
      { name: 'Himachali Siddu & Dham', description: 'Hearty mountain steamed breads and traditional regional festival meal.', type: 'Vegetarian' },
      { name: 'Hot Chai & Mall Road Snacks', description: 'Crisp evening snacks along Manali and Shimla’s classic hillside promenades.', type: 'Street Food & Sweets' },
    ],
    nearbySlugs: ['kashmir', 'leh-ladakh', 'delhi-agra'],
  },
  {
    slug: 'kashmir',
    name: 'Kashmir',
    stateOrRegion: 'Jammu & Kashmir',
    country: 'India',
    scope: 'domestic',
    featured: true,
    scenicTheme: 'alpine-lake',
    heroImage: kashmirDalLakeImg,
    paletteSeed: 53,
    tagline: 'Dal Lake houseboats, Srinagar Mughal Gardens, Sonmarg meadows, Gulmarg Gondola, and Pahalgam valleys.',
    overview:
      'Explore the classic Kashmir Valley circuit across Srinagar, Sonmarg, Gulmarg, and Pahalgam—staying a night aboard a Deluxe Houseboat on Dal Lake while discovering Chashma Shahi, Nishat Bagh, Shalimar Bagh, Shankaracharya Temple, Hazratbal Shrine, Jamia Masjid, and alpine snow peaks.',
    bestTime: 'April to October (gardens & meadows) · December to February (snow)',
    suggestedDuration: '4 Nights / 5 Days',
    indicativeBudgetInr: 'Price on Enquiry',
    categories: ['Honeymoon', 'Family Holidays', 'Hill Stations'],
    attractions: [
      {
        name: 'Dal Lake Houseboats & Mughal Gardens',
        location: 'Srinagar',
        description: 'Serene carved cedar houseboats, optional Shikara rides, Chashma Shahi, Nishat Bagh, and Shalimar Bagh.',
        theme: 'alpine-lake',
        image: kashmirDalLakeImg,
      },
      {
        name: 'Gulmarg Alpine Meadow & Gondola',
        location: 'Gulmarg',
        description: 'Pine-fringed meadows and optional two-phase Gondola cable car ascending to Kongdoori and Afarwat ridge.',
        theme: 'himalayan-peaks',
        image: kashmirGulmargImg,
      },
      {
        name: 'Sonmarg & Pahalgam Valleys',
        location: 'Kashmir Valley',
        description: 'Golden meadow day trips and optional local excursions to Chandanwari, Betaab Valley, and Aru.',
        theme: 'alpine-lake',
        image: kashmirGulmargImg,
      },
    ],
    thingsToDo: [
      { title: 'Deluxe Houseboat Overnight', category: 'Honeymoon', detail: 'Experience an evening stay moored on tranquil Dal Lake.' },
      { title: 'Gulmarg Gondola (Optional)', category: 'Adventure', detail: 'Optional two-phase cable car tickets to Kongdoori and Afarwat confirmed on enquiry.' },
      { title: 'Srinagar Shrines & Gardens', category: 'Cultural Experiences', detail: 'Visit Shankaracharya Temple, Hazratbal Shrine, Jamia Masjid, Mughal Gardens, and Tulip Garden.' },
    ],
    localFood: [
      { name: 'Kashmiri Kahwa', description: 'Warm saffron-infused green tea accented with cardamom and crushed almonds.', type: 'Regional Specialty' },
      { name: 'Traditional Kashmiri Cuisine', description: 'Aromatic slow-cooked valley dishes prepared with saffron and mild whole spices.', type: 'Regional Specialty' },
    ],
    nearbySlugs: ['leh-ladakh', 'kullu-manali', 'delhi-agra'],
  },
  {
    slug: 'darjeeling',
    name: 'Darjeeling',
    stateOrRegion: 'West Bengal & Sikkim',
    country: 'India',
    scope: 'domestic',
    featured: true,
    scenicTheme: 'tea-gardens',
    heroImage: darjeelingKanchenjungaImg,
    paletteSeed: 54,
    tagline: 'Kanchenjunga dawn from Tiger Hill, rolling heritage tea estates, Gangtok monasteries, and Tsomgo glacial lake.',
    overview:
      'VK Travels’ East Himalayan honeymoon circuit pairs Darjeeling’s famed Tiger Hill sunrise, Batasia Loop, Ghoom Monastery, Peace Pagoda, and tea gardens with Gangtok’s Rumtek Monastery, Banjhakri Falls, Do-drul Chorten, Tsomgo Lake (12,400 ft), and Baba Mandir (13,100 ft).',
    bestTime: 'March to May & October to December',
    suggestedDuration: '4 Nights / 5 Days',
    indicativeBudgetInr: 'Price on Enquiry',
    categories: ['Honeymoon', 'Hill Stations', 'Cultural Experiences'],
    attractions: [
      {
        name: 'Tiger Hill & Darjeeling Tea Estates',
        location: 'Darjeeling',
        description: 'Early 4:00 AM sunrise panorama across Kanchenjunga paired with Ghoom Monastery, Batasia Loop, and lush tea gardens.',
        theme: 'tea-gardens',
        image: darjeelingKanchenjungaImg,
      },
      {
        name: 'Tsomgo Lake & Baba Mandir',
        location: 'East Sikkim (near Gangtok)',
        description: 'Glacial alpine lake at 12,400 ft and revered Baba Mandir at 13,100 ft framed by misty Himalayan peaks.',
        theme: 'alpine-lake',
        image: gangtokTsomgoLakeImg,
      },
      {
        name: 'Rumtek Monastery & Gangtok Sightseeing',
        location: 'Gangtok',
        description: 'Serene Buddhist monasteries, Banjhakri Water Fall, Do-drul Chorten, and Research Institute of Tibetology.',
        theme: 'himalayan-peaks',
        image: gangtokTsomgoLakeImg,
      },
    ],
    thingsToDo: [
      { title: 'Tiger Hill Kanchenjunga Dawn', category: 'Hill Stations', detail: 'Start early for golden sunrise views followed by Ghoom Monastery and Batasia Loop.' },
      { title: 'Tsomgo Lake High-Altitude Excursion', category: 'Adventure', detail: 'Day trip from Gangtok to glacial Tsomgo Lake and Baba Mandir (permits apply).' },
      { title: 'Special Candlelight Dinner', category: 'Honeymoon', detail: 'One romantic candlelight dinner included in the 4N/5D honeymoon package.' },
    ],
    localFood: [
      { name: 'Darjeeling First-Flush Tea', description: 'Delicate floral orthodox tea freshly brewed overlooking terraced slopes.', type: 'Regional Specialty' },
      { name: 'Himalayan Momos & Thukpa', description: 'Warm savoury dumplings and hearty broths served across Darjeeling and Gangtok.', type: 'Regional Specialty' },
    ],
    nearbySlugs: ['sikkim', 'shillong', 'ooty'],
  },
  {
    slug: 'coorg',
    name: 'Coorg & Chikkamagaluru',
    stateOrRegion: 'Karnataka',
    country: 'India',
    scope: 'domestic',
    featured: true,
    scenicTheme: 'tea-gardens',
    heroImage: coorgCoffeeAbbeyFallsImg,
    paletteSeed: 55,
    tagline: 'Misty coffee estates, Abbey Falls, Golden Temple, royal Mysore Palace, and Mullayanagiri ridges.',
    overview:
      'Linking Kodagu (Coorg) with Chikkamagaluru and royal Mysore, this Western Ghats circuit brings together Dubare Elephant Camp, Namdroling Monastery (Golden Temple), Abbey Falls, Raja Seat, Coffee Museum, Mullayanagiri Peak, Belur and Halebeedu temples, and Mysore Palace.',
    bestTime: 'September to March (lush hills & pleasant weather)',
    suggestedDuration: '2 Nights / 3 Days or 3 Nights / 4 Days',
    indicativeBudgetInr: 'Price on Enquiry',
    categories: ['Family Holidays', 'Hill Stations', 'Honeymoon', 'Adventure'],
    attractions: [
      {
        name: 'Abbey Falls, Dubare & Golden Temple',
        location: 'Madikeri & Kushalnagar',
        description: 'Lush forested cascades, Dubare Elephant Camp, Nisargadhama Reserve, and Namdroling Monastery.',
        theme: 'tea-gardens',
        image: coorgCoffeeAbbeyFallsImg,
      },
      {
        name: 'Chikkamagaluru Coffee Peaks',
        location: 'Chikkamagaluru',
        description: 'Mullayanagiri Peak, Baba Budangiri, Manikya Dhara Falls, Jhari Falls, Z Point, and Coffee Museum.',
        theme: 'eastern-ghats',
        image: chikmagalurCoffeePeaksImg,
      },
      {
        name: 'Mysore Palace & Brindavan Gardens',
        location: 'Mysore',
        description: 'Illuminated royal Wodeyar palace paired with Chamundi Hills and musical fountain gardens.',
        theme: 'heritage-ruins',
        image: mysorePalaceDuskImg,
      },
    ],
    thingsToDo: [
      { title: 'Coorg Plantation & Waterfall Drive', category: 'Nature', detail: 'Cover Abbey Falls, Raja Seat, Madikeri Fort, Omkareshwara Temple, and Dubare.' },
      { title: 'Chikkamagaluru Ridge Walks', category: 'Adventure', detail: 'Explore Mullayanagiri Peak, Z Point, Kemmannugundi, and Baba Budangiri.' },
      { title: 'Belur & Halebeedu Heritage Stops', category: 'Cultural Experiences', detail: 'Admire intricate Hoysala stone temple carvings on the Mysore loop.' },
    ],
    localFood: [
      { name: 'Fresh Filter Coffee & Malnad Staples', description: 'Aromatic estate-grown coffee paired with traditional Karnataka vegetarian meals.', type: 'Regional Specialty' },
      { name: 'Mysore Pak & Regional Sweets', description: 'Classic ghee-rich sweets and coastal-hill snacks along the route.', type: 'Street Food & Sweets' },
    ],
    nearbySlugs: ['ooty', 'wayanad', 'kerala'],
  },
  {
    slug: 'shirdi',
    name: 'Shirdi',
    stateOrRegion: 'Maharashtra',
    country: 'India',
    scope: 'domestic',
    featured: true,
    scenicTheme: 'temple-gopuram',
    heroImage: shirdiTempleCourtyardImg,
    paletteSeed: 56,
    tagline: 'Sacred Sai Baba darshan paired with Ellora Caves, Bibi Ka Maqbara, Trimbakeshwar, and Shani Shingnapur.',
    overview:
      'Stay comfortably in Shirdi for Sai Baba Samadhi Mandir, Dwarakamai, Chavadi, and Mhalsapati House while exploring Maharashtra’s celebrated heritage and pilgrimage excursions: the rock-cut Kailasa Temple at Ellora, Aurangabad, Trimbakeshwar Jyotirlinga, Panchavati, and Shani Shingnapur.',
    bestTime: 'October to March',
    suggestedDuration: '3 Nights / 4 Days',
    indicativeBudgetInr: 'Price on Enquiry',
    categories: ['Temple Tours', 'Family Holidays', 'Cultural Experiences'],
    attractions: [
      {
        name: 'Shirdi Sai Baba Mandir & Shrines',
        location: 'Shirdi',
        description: 'Revered Samadhi Mandir, Dwarakamai Masjid, Baba Chavadi, and Mhalsapati House.',
        theme: 'temple-gopuram',
        image: shirdiTempleCourtyardImg,
      },
      {
        name: 'Ellora Caves (Kailasa Temple)',
        location: 'Near Aurangabad',
        description: 'World-famous monolithic basalt rock-cut temples paired with Bibi Ka Maqbara.',
        theme: 'heritage-ruins',
        image: shirdiElloraKailasaImg,
      },
      {
        name: 'Trimbakeshwar & Shani Shingnapur',
        location: 'Nashik & Ahmednagar',
        description: 'Ancient Shiva Jyotirlinga, Panchavati, and revered Shani Shingnapur shrine.',
        theme: 'temple-gopuram',
        image: shirdiTempleCourtyardImg,
      },
    ],
    thingsToDo: [
      { title: 'Shirdi Darshan & Aarti', category: 'Temple Tours', detail: 'Calm local circuit covering Samadhi Mandir, Dwarakamai, and Chavadi.' },
      { title: 'Ellora & Aurangabad Day Trip', category: 'Cultural Experiences', detail: 'Visit Kailasa Temple and Bibi Ka Maqbara in a private A/C vehicle.' },
      { title: 'Nashik & Shani Shingnapur', category: 'Temple Tours', detail: 'Excursions to Trimbakeshwar, Panchavati, and Shani Shingnapur.' },
    ],
    localFood: [
      { name: 'Maharashtrian Vegetarian Thali', description: 'Wholesome regional meals widely served across Shirdi and Nashik.', type: 'Vegetarian' },
      { name: 'Prasad & Local Sweet Treats', description: 'Traditional temple laddoos and regional snacks available near the complex.', type: 'Street Food & Sweets' },
    ],
    nearbySlugs: ['tirupati', 'rameswaram', 'delhi-agra'],
  },
  {
    slug: 'rameswaram',
    name: 'Rameswaram',
    stateOrRegion: 'Tamil Nadu',
    country: 'India',
    scope: 'domestic',
    featured: true,
    scenicTheme: 'coastal-palm',
    heroImage: rameswaramPambanImg,
    paletteSeed: 57,
    tagline: 'Island corridors of Ramanathaswamy Temple, Pamban sea bridge, Madurai gopurams, and Kanyakumari sunrise.',
    overview:
      'Connecting Tamil Nadu’s sacred coastal and temple capitals—Madurai, Rameswaram, and Kanyakumari—this circuit blends ancient Dravidian architecture, Pamban Bridge seascapes, Dhanushkodi, Vivekananda Rock Memorial, and Courtallam Falls.',
    bestTime: 'October to April',
    suggestedDuration: '3 Nights / 4 Days',
    indicativeBudgetInr: 'Price on Enquiry',
    categories: ['Temple Tours', 'Family Holidays', 'Cultural Experiences'],
    attractions: [
      {
        name: 'Ramanathaswamy Temple & Pamban Bridge',
        location: 'Rameswaram',
        description: 'Sacred island Jyotirlinga, Agni Theertham, Dhanushkodi, and iconic Indian Ocean sea bridges.',
        theme: 'coastal-palm',
        image: rameswaramPambanImg,
      },
      {
        name: 'Meenakshi Amman Temple',
        location: 'Madurai',
        description: 'Towering sculpted Dravidian gopurams, Thirumalai Nayakar Mahal, and sacred hill temples.',
        theme: 'temple-gopuram',
        image: maduraiMeenakshiImg,
      },
      {
        name: 'Vivekananda Rock & Thiruvalluvar Statue',
        location: 'Kanyakumari',
        description: 'Dramatic meeting-point sea islands, Kumari Amman Temple, and coastal sunset point.',
        theme: 'coastal-palm',
        image: kanyakumariRockImg,
      },
    ],
    thingsToDo: [
      { title: 'Madurai Heritage Temple Walk', category: 'Temple Tours', detail: 'Cover Meenakshi Amman, Azhagar Kovil, Thirupparankundram, and Nayakar Mahal.' },
      { title: 'Rameswaram & Dhanushkodi Circuit', category: 'Cultural Experiences', detail: 'Visit Ramanathaswamy Temple, Agni Theertham, Dhanushkodi, and APJ Abdul Kalam House.' },
      { title: 'Kanyakumari Sunset & Courtallam', category: 'Family Holidays', detail: 'Pair the tip of India with Vattakottai Fort and Courtallam Falls.' },
    ],
    localFood: [
      { name: 'Madurai Vegetarian Tiffin & Meals', description: 'Crisp dosas, idlis, and aromatic South Indian filter coffee.', type: 'Vegetarian' },
      { name: 'Madurai Jigarthanda', description: 'Iconic chilled local beverage popular near temple streets.', type: 'Street Food & Sweets' },
    ],
    nearbySlugs: ['tirupati', 'pondicherry', 'kodaikanal'],
  },
  {
    slug: 'vaishno-devi',
    name: 'Vaishno Devi',
    stateOrRegion: 'Jammu & Kashmir',
    country: 'India',
    scope: 'domestic',
    featured: true,
    scenicTheme: 'himalayan-peaks',
    heroImage: vaishnoDeviKatraImg,
    paletteSeed: 58,
    tagline: 'Sacred Trikuta Mountain trek from Katra paired with Pahalgam, Gulmarg, Srinagar Houseboat, and Sonmarg.',
    overview:
      'VK Travels’ 5N/6D Vaishno Devi Devotional Trip unites the revered 12 km uphill pilgrimage to Mata Vaishno Devi Shrine in Katra with the alpine beauty of Kashmir—Pahalgam valleys, Gulmarg Gondola, Srinagar Mughal Gardens, Dal Lake houseboat, and Sonmarg.',
    bestTime: 'March to October (pleasant trekking & meadows) · Winter snowfall Dec–Feb',
    suggestedDuration: '5 Nights / 6 Days',
    indicativeBudgetInr: 'Price on Enquiry',
    categories: ['Temple Tours', 'Family Holidays', 'Hill Stations'],
    attractions: [
      {
        name: 'Mata Vaishno Devi Trail (Trikuta Hills)',
        location: 'Katra, Jammu',
        description: 'Revered 12 km hillside pilgrimage trail rising through pine ridges from Katra.',
        theme: 'himalayan-peaks',
        image: vaishnoDeviKatraImg,
      },
      {
        name: 'Gulmarg Gondola & Pahalgam',
        location: 'Kashmir Valley',
        description: 'Alpine meadows, pine valleys, and optional two-phase cable car views.',
        theme: 'himalayan-peaks',
        image: kashmirGulmargImg,
      },
      {
        name: 'Dal Lake Houseboat & Mughal Gardens',
        location: 'Srinagar',
        description: 'Shalimar Bagh, Nishat Bagh, Chashma Shahi, Shankaracharya Temple, and Dal Lake stay.',
        theme: 'alpine-lake',
        image: kashmirDalLakeImg,
      },
    ],
    thingsToDo: [
      { title: 'Katra to Vaishno Devi Darshan', category: 'Temple Tours', detail: 'Complete the full-day 12 km pilgrimage trek from the Katra base.' },
      { title: 'Kashmir Valley Extension', category: 'Hill Stations', detail: 'Continue by Private Innova through Pahalgam, Gulmarg, Srinagar, and Sonmarg.' },
    ],
    localFood: [
      { name: 'North Indian Vegetarian Meals', description: 'Simple wholesome vegetarian fare readily available across Katra and Srinagar.', type: 'Vegetarian' },
      { name: 'Kashmiri Kahwa', description: 'Warm saffron green tea with cardamom and almonds for crisp mountain evenings.', type: 'Regional Specialty' },
    ],
    nearbySlugs: ['kashmir', 'amarnath', 'leh-ladakh'],
  },
  {
    slug: 'amarnath',
    name: 'Amarnath',
    stateOrRegion: 'Jammu & Kashmir',
    country: 'India',
    scope: 'domestic',
    featured: true,
    scenicTheme: 'himalayan-peaks',
    heroImage: amarnathValleyImg,
    paletteSeed: 59,
    tagline: 'High-altitude Baltal–Panjtarni helicopter pilgrimage to the sacred Amarnath Holy Cave.',
    overview:
      'Based out of Sonamarg, this focused 2-night / 3-day yatra arranges transfers to Neelgrath Helipad (Baltal), return helicopter flights to Panjtarni, and access to the revered naturally formed ice Shivling at Amarnath Holy Cave.',
    bestTime: 'Annual Amarnath Yatra window (weather & Shrine Board schedule permitting)',
    suggestedDuration: '2 Nights / 3 Days',
    indicativeBudgetInr: 'Price on Enquiry',
    categories: ['Temple Tours', 'Adventure', 'Hill Stations'],
    attractions: [
      {
        name: 'Amarnath Holy Cave',
        location: 'South Kashmir Himalayas',
        description: 'Sacred cave shrine famed for its naturally formed ice Shivling (~6 km from Panjtarni helipad).',
        theme: 'himalayan-peaks',
        image: amarnathValleyImg,
      },
      {
        name: 'Sonamarg & Baltal Valley',
        location: 'Ganderbal District',
        description: 'Scenic alpine base valley serving as the gateway to Neelgrath Helipad.',
        theme: 'alpine-lake',
        image: amarnathValleyImg,
      },
    ],
    thingsToDo: [
      { title: 'Baltal–Panjtarni Helicopter Ride', category: 'Temple Tours', detail: 'Weather-permitting mountain helicopter flights saving long trekking days.' },
      { title: 'Sonamarg Base Stay', category: 'Wellness', detail: 'Rest with daily breakfast and dinner at Sonamarg before and after darshan.' },
    ],
    localFood: [
      { name: 'Warm Vegetarian Yatra Meals', description: 'Simple nourishing meals provided at Sonamarg hotel.', type: 'Vegetarian' },
    ],
    nearbySlugs: ['vaishno-devi', 'kashmir', 'leh-ladakh'],
  },
  {
    slug: 'chardham',
    name: 'Char Dham',
    stateOrRegion: 'Uttarakhand',
    country: 'India',
    scope: 'domestic',
    featured: true,
    scenicTheme: 'himalayan-peaks',
    heroImage: chardhamKedarnathImg,
    paletteSeed: 60,
    tagline: 'Sacred 12-day Garhwal Himalayan pilgrimage to Yamunotri, Gangotri, Kedarnath, and Badrinath.',
    overview:
      'VK Travels’ comprehensive 11-night / 12-day Char Dham Yatra links Haridwar’s Har Ki Pauri Ganga Aarti and Rishikesh with all four revered Himalayan dhams—Yamunotri, Gangotri, Kedarnath, and Badrinath—plus Mana Village and the Panch Prayag confluences.',
    bestTime: 'Late April / May to June & September to October (official temple opening window)',
    suggestedDuration: '11 Nights / 12 Days',
    indicativeBudgetInr: 'Price on Enquiry',
    categories: ['Temple Tours', 'Family Holidays', 'Adventure'],
    attractions: [
      {
        name: 'Shri Kedarnath & Badrinath Temples',
        location: 'Garhwal Himalayas',
        description: 'Iconic stone mountain shrines surrounded by towering snow-dusted peaks and Tapt Kund.',
        theme: 'himalayan-peaks',
        image: chardhamKedarnathImg,
      },
      {
        name: 'Har Ki Pauri & Rishikesh',
        location: 'Haridwar & Rishikesh',
        description: 'Sacred Ganga Aarti evening lamps, Ram Jhula, Laxman Jhula, Mansa Devi, and Chandi Devi.',
        theme: 'temple-gopuram',
        image: chardhamHaridwarAartiImg,
      },
      {
        name: 'Yamunotri, Gangotri & Mana Village',
        location: 'Uttarkashi & Chamoli',
        description: 'Sacred river origins, Surya Kund, Bhagirathi valley drives, and India’s last border village.',
        theme: 'himalayan-peaks',
        image: chardhamKedarnathImg,
      },
    ],
    thingsToDo: [
      { title: 'Evening Ganga Aarti', category: 'Temple Tours', detail: 'Experience Har Ki Pauri evening prayers at the start and end of the yatra.' },
      { title: 'Four Sacred Dham Darshans', category: 'Temple Tours', detail: 'Complete Yamunotri, Gangotri, Kedarnath, and Badrinath with tour manager support.' },
      { title: 'Mana Village & Prayag Confluences', category: 'Cultural Experiences', detail: 'Visit Vyasa Gufa, Ganesh Gufa, Bhim Pul, Devprayag, and Tehri Dam.' },
    ],
    localFood: [
      { name: 'Pure Vegetarian Yatra Meals', description: 'Daily breakfast, lunch, and dinner served strictly vegetarian throughout the tour.', type: 'Vegetarian' },
    ],
    nearbySlugs: ['delhi-agra', 'vaishno-devi', 'kullu-manali'],
  },
  {
    slug: 'pondicherry',
    name: 'Pondicherry',
    stateOrRegion: 'Puducherry',
    country: 'India',
    scope: 'domestic',
    featured: true,
    heroImage: destPondicherryHeroImg,
    scenicTheme: 'coastal-palm',
    paletteSeed: 61,
    tagline: 'French colonial streets, serene Bay of Bengal beaches, Auroville, and Mahabalipuram coastal heritage.',
    overview:
      'Pondicherry (Puducherry) blends quiet French colonial lanes and historic coastal landmarks with tranquil beaches along the Bay of Bengal. Easily paired with an en-route stop at Mahabalipuram from Chennai, this getaway highlights Paradise Beach, Auroville Beach, Promenade Beach, Auroville, the Botanical Garden, Pondicherry Lighthouse, Jawahar Toy Museum, French War Memorial, and Sri Manakula Vinayagar Temple.',
    bestTime: 'October to March (pleasant coastal weather for sightseeing and beaches)',
    suggestedDuration: '2 Nights / 3 Days',
    indicativeBudgetInr: 'Price on Enquiry',
    categories: ['Beach Holidays', 'Cultural Experiences', 'Weekend Getaways'],
    attractions: [
      {
        name: 'Paradise, Auroville & Promenade Beaches',
        location: 'Pondicherry Coast',
        description: 'Unwind across calm stretches of golden sand, sea breezes, and scenic shoreline promenades.',
        theme: 'coastal-palm',
        image: destPondicherryParadiseBeachImg,
      },
      {
        name: 'Auroville & Botanical Garden',
        location: 'Pondicherry',
        description: 'Peaceful township surroundings paired with shaded botanical pathways and historic flora.',
        theme: 'eastern-ghats',
        image: destPondicherryAurovilleImg,
      },
      {
        name: 'Pondicherry Lighthouse, French War Memorial & Jawahar Toy Museum',
        location: 'White Town & Coastal Precinct',
        description: 'Classic colonial architecture, seafront viewpoints, and family-friendly heritage stops.',
        theme: 'heritage-ruins',
        image: destPondicherryWhiteTownImg,
      },
      {
        name: 'Sri Manakula Vinayagar Temple & Mahabalipuram (En Route)',
        location: 'Pondicherry & ECR Route',
        description: 'Revered local shrine complemented by the coastal stone heritage of Mahabalipuram on the drive from Chennai.',
        theme: 'temple-gopuram',
        image: destPondicherryAshramTempleImg,
      },
    ],
    thingsToDo: [
      { title: 'Coastal Beach Hopping', category: 'Beach Holidays', detail: 'Spend a relaxed day visiting Paradise Beach, Auroville Beach, and Promenade Beach.' },
      { title: 'French Quarter & Landmarks', category: 'Cultural Experiences', detail: 'Explore the Pondicherry Lighthouse, French War Memorial, Botanical Garden, and Jawahar Toy Museum.' },
      { title: 'Temple & Heritage Stops', category: 'Sightseeing', detail: 'Visit Sri Manakula Vinayagar Temple and enjoy Mahabalipuram sightseeing en route from Chennai.' },
    ],
    localFood: [
      { name: 'Tamil Coastal & Vegetarian Fare', description: 'Fresh South Indian tiffin, rice meals, and aromatic filter coffee available throughout the town.', type: 'Vegetarian' },
      { name: 'Local Bakery & Café Classics', description: 'Fresh breads, pastries, and relaxed seaside café snacks inspired by Pondicherry’s heritage.', type: 'Street Food & Sweets' },
    ],
    nearbySlugs: ['tirupati', 'rameswaram', 'kodaikanal'],
    seoTitle: 'Pondicherry Travel Guide | Beaches, Auroville & Tours | VK Travels',
    seoDescription:
      'Explore Pondicherry with VK Travels: Paradise Beach, Promenade Beach, Auroville, Botanical Garden, French War Memorial, Sri Manakula Vinayagar Temple, and tour packages.',
  },
  {
    slug: 'kodaikanal',
    name: 'Madurai & Kodaikanal',
    stateOrRegion: 'Tamil Nadu',
    country: 'India',
    scope: 'domestic',
    featured: true,
    scenicTheme: 'eastern-ghats',
    paletteSeed: 62,
    heroImage: destKodaikanalHeroImg,
    tagline: 'Misty Palani Hills lakes, waterfalls, pine viewpoints, and convenient Madurai gateway transfers.',
    overview:
      'Paired with arrivals and departures via Madurai Railway Station or Airport, Kodaikanal is a serene hill-station retreat nestled high in Tamil Nadu’s Palani Hills. Known for cool mountain air, misty valley viewpoints, and wooded slopes, it features Kodaikanal Lake, Silver Cascade Falls, Dolphin’s Nose Viewpoint, Pillar Rocks, Coaker’s Walk, Botanical Gardens, Kurinji Temple, Moir Point, Vattakanal Falls, and Shenbaganur Museum.',
    bestTime: 'September to May (cool pleasant hill weather and clear valley viewpoints)',
    suggestedDuration: '2 Nights / 3 Days',
    indicativeBudgetInr: 'Price on Enquiry',
    categories: ['Family Holidays', 'Hill Stations', 'Weekend Getaways'],
    attractions: [
      {
        name: 'Kodaikanal Lake & Coaker’s Walk',
        location: 'Central Kodaikanal',
        description: 'Scenic star-shaped hill lake surrounded by cool ridge pathways and sweeping valley panoramas.',
        theme: 'alpine-lake',
        image: destKodaikanalLakeCoakersImg,
      },
      {
        name: 'Dolphin’s Nose & Pillar Rocks',
        location: 'Upper Palani Hills',
        description: 'Dramatic cliffside viewpoints overlooking deep forested gorges and towering granite formations.',
        theme: 'eastern-ghats',
        image: destKodaikanalPillarRocksImg,
      },
      {
        name: 'Silver Cascade & Vattakanal Falls',
        location: 'Kodaikanal Ghat & Vattakanal',
        description: 'Refreshing cascading waterfalls framed by lush green hillside vegetation.',
        theme: 'waterfall-mist',
        image: destKodaikanalSilverCascadeImg,
      },
      {
        name: 'Botanical Gardens, Kurinji Temple, Moir Point & Shenbaganur Museum',
        location: 'Kodaikanal',
        description: 'Peaceful flora gardens, hillside temple darshan, ridge viewpoints, and natural history museum.',
        theme: 'temple-gopuram',
        image: destKodaikanalGardensKurinjiImg,
      },
    ],
    thingsToDo: [
      { title: 'Kodaikanal Lakes & Viewpoints', category: 'Hill Stations', detail: 'Enjoy Kodaikanal Lake, Coaker’s Walk, Moir Point, Dolphin’s Nose, and Pillar Rocks.' },
      { title: 'Waterfalls & Nature Walks', category: 'Nature', detail: 'Visit Silver Cascade Falls, Vattakanal Falls, Botanical Gardens, and Shenbaganur Museum.' },
      { title: 'Temple Visit & Local Shopping', category: 'Family Holidays', detail: 'Visit Kurinji Temple and spend an evening browsing Kodaikanal’s hill-town markets.' },
    ],
    localFood: [
      { name: 'Hill-Station Homemade Chocolates & Hot Chai', description: 'Popular local chocolates and warm tea ideal for misty Kodaikanal evenings.', type: 'Street Food & Sweets' },
      { name: 'South Indian Vegetarian Meals', description: 'Warm regional thalis, dosas, and idlis served across Kodaikanal and Madurai.', type: 'Vegetarian' },
    ],
    nearbySlugs: ['ooty', 'rameswaram', 'pondicherry'],
    seoTitle: 'Madurai & Kodaikanal Travel Guide | Hill Station Tours | VK Travels',
    seoDescription:
      'Discover Madurai & Kodaikanal with VK Travels: Kodaikanal Lake, Silver Cascade Falls, Dolphin’s Nose, Pillar Rocks, Coaker’s Walk, Kurinji Temple, and curated tours.',
  },
];

// Build automatic rich fallback destinations for all directory places not yet in FLAGSHIP_DESTINATIONS
function buildDirectoryDestinations(): Destination[] {
  const existingSlugs = new Set(FLAGSHIP_DESTINATIONS.map((d) => d.slug));
  const generated: Destination[] = [];
  let seed = 20;

  for (const group of DOMESTIC_STATE_DIRECTORY) {
    for (const item of group.destinations) {
      if (existingSlugs.has(item.slug)) continue;
      seed += 1;

      const siblingSlugs = group.destinations
        .filter((s) => s.slug !== item.slug)
        .slice(0, 3)
        .map((s) => s.slug);

      generated.push({
        slug: item.slug,
        name: item.name,
        stateOrRegion: group.state,
        country: 'India',
        scope: 'domestic',
        scenicTheme: item.theme,
        paletteSeed: seed,
        ...(item.heroImage ? { heroImage: item.heroImage } : {}),
        tagline: `${item.highlight} in ${group.state}.`,
        overview: `${item.name} is one of ${group.state}'s celebrated destinations, prized for ${item.highlight.toLowerCase()}. VK Travels arranges customized private road trips, curated stays, and flexible sightseeing plans starting from Tirupati or your preferred arrival city.`,
        bestTime: group.region === 'North & Himalayas' ? 'March to June & September to November' : 'October to March',
        suggestedDuration: '2 Nights / 3 Days or 3 Nights / 4 Days',
        indicativeBudgetInr: 'Indicative estimate shared upon itinerary preference (subject to confirmation)',
        categories: item.categories,
        attractions: [
          {
            name: `${item.name} Primary Landmarks`,
            location: item.name,
            description: `Explore ${item.highlight} along with surrounding viewpoints and heritage sites.`,
            theme: item.theme,
            ...(item.attractionImages?.[0] ? { image: item.attractionImages[0] } : {}),
          },
          {
            name: `${group.state} Cultural & Nature Trails`,
            location: `${item.name} Surroundings`,
            description: `Unhurried day excursions showcasing the distinctive landscape and local traditions of ${group.state}.`,
            theme: 'eastern-ghats',
            ...(item.attractionImages?.[1] || group.state === 'Kerala'
              ? { image: item.attractionImages?.[1] || '/assets/aistudio/image_2830d9ca.png' }
              : {}),
          },
          {
            name: 'Local Bazaars & Artisan Markets',
            location: `Central ${item.name}`,
            description: 'Evening strolls for regional crafts, handlooms, spices, and warm hospitality.',
            theme: 'heritage-ruins',
            ...(item.attractionImages?.[2] || group.state === 'Kerala'
              ? { image: item.attractionImages?.[2] || '/assets/aistudio/image_82c8eb7a.png' }
              : {}),
          },
        ],
        thingsToDo: [
          { title: 'Private Guided Sightseeing', category: 'Sightseeing', detail: `Cover key monuments, viewpoints, and highlights across ${item.name} at a comfortable pace.` },
          { title: 'Regional Cuisine & Street Walks', category: 'Food & Culture', detail: `Sample authentic flavours and traditional specialities unique to ${group.state}.` },
          { title: 'Nearby Scenic Excursions', category: 'Nature', detail: `Pair ${item.name} with neighbouring circuits in ${group.state}.` },
        ],
        localFood: [
          {
            name: `${group.state} Traditional Thali`,
            description: `Wholesome regional meal showcasing seasonal produce, lentils, and classic spices of ${group.state}.`,
            type: 'Vegetarian',
          },
          {
            name: `${item.name} Market Specialities`,
            description: 'Freshly prepared local snacks, sweets, and regional beverages found near popular viewpoints.',
            type: 'Street Food & Sweets',
          },
        ],
        nearbySlugs: siblingSlugs.length > 0 ? siblingSlugs : ['tirupati', 'araku-valley', 'ooty'],
      });
    }
  }

  return generated;
}

export const ALL_DESTINATIONS: Destination[] = [
  ...FLAGSHIP_DESTINATIONS,
  ...buildDirectoryDestinations(),
];

const INTERNATIONAL_DISPLAY_ORDER = [
  'thailand',
  'singapore',
  'malaysia',
  'bali',
  'vietnam',
  'dubai',
  'sri-lanka',
  'maldives',
  'europe',
  'nepal',
];

export const INTERNATIONAL_DESTINATIONS = ALL_DESTINATIONS
  .filter((d) => d.scope === 'international')
  .sort((a, b) => {
    const ia = INTERNATIONAL_DISPLAY_ORDER.indexOf(a.slug);
    const ib = INTERNATIONAL_DISPLAY_ORDER.indexOf(b.slug);
    return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
  });
export const DOMESTIC_FLAGSHIP_DESTINATIONS = FLAGSHIP_DESTINATIONS.filter((d) => d.scope === 'domestic');

export function getDestinationBySlug(slug?: string): Destination | undefined {
  if (!slug) return undefined;
  return ALL_DESTINATIONS.find((d) => d.slug === slug);
}
