export function getStylistRecommendation(hairLength, occasion) {
  let title = "";
  let description = "";
  let recommendedIds = [];

  if (occasion === "casual") {
    if (hairLength === "panjang") {
      title = "Effortless Summer Chic ✨";
      description = "Untuk rambut panjang dan tebal, cepol rambutmu tinggi-tinggi menggunakan *Aesthetic Daisy Claw Clip* jumbo kami agar nyaman bebas gerah seharian. Sempurnakan dengan *Graceful Thin Bangle* di pergelangan tangan untuk sentuhan berkilau yang kasual namun manis.";
      recommendedIds = ["jepitan-daisy", "gelang-bangle"];
    } else {
      title = "Casual Romantic Vibe 🌸";
      description = "Gaya santai yang tetap memancarkan aura manis. Jepit sebagian rambutmu dengan *Classic Matte Claw Clip* (half-up do), lalu tambahkan *Graceful Thin Bangle* untuk menonjolkan keindahan jemarimu saat nongkrong santai.";
      recommendedIds = ["jepitan-minimalis", "gelang-bangle"];
    }
  } else if (occasion === "date") {
    if (hairLength === "pendek") {
      title = "Sweet Heart Date Night 💕";
      description = "Rambut pendekmu akan terlihat sangat manis dengan volume instan dari *Padded Velvet Headband* warna rose gold. Padukan dengan kalung *Chérie Sweet Heart* untuk mengisi area leher secara halus dan romantis, pasti bikin pasangan terpesona!";
      recommendedIds = ["bando-velvet", "kalung-sweet-heart"];
    } else {
      title = "Elegant Date Muse 🌹";
      description = "Tampil memikat dengan mengurai rambut indahmu yang dipercantik oleh *Pearl Blossom Headband*. Lengkapi look romantis ini dengan *Aurora Rose Gold Chain Bracelet* yang berkedip lembut mengikuti setiap gerakan manismu.";
      recommendedIds = ["bando-pearl", "gelang-aurora"];
    }
  } else if (occasion === "kerja") {
    title = "Minimalist Professional 💼";
    description = "Gaya bersih, rapi, dan percaya diri untuk mendukung produktivitasmu. Gunakan *Classic Matte Claw Clip* untuk merapikan rambut ke belakang dengan gaya french twist. Sempurnakan penampilan profesionalmu dengan *Minimalist Pearl Drop Necklace* yang elegan namun bersahaja.";
    recommendedIds = ["jepitan-minimalis", "kalung-pearl-drop"];
  } else if (occasion === "pesta") {
    title = "Glow of the Night ✨";
    description = "Siap menjadi pusat perhatian di pesta pernikahan atau acara spesial! Gunakan bando mutiara *Pearl Blossom Headband* yang berkilau layaknya mahkota kecil, dan pasangkan dengan gelang premium berlapis emas *Aurora Rose Gold Chain Bracelet* untuk kilauan kemewahan yang utuh.";
    recommendedIds = ["bando-pearl", "gelang-aurora"];
  }

  return {
    title,
    description,
    recommendedProductIds: recommendedIds
  };
}
