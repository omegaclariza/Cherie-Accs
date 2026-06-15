export function getStylistRecommendation(hairLength, occasion) {
  let title = "";
  let description = "";
  let recommendedIds = [];

  if (occasion === "casual") {
    if (hairLength === "panjang") {
      title = "Coquette Aesthetic Chill ✨";
      description = "Untuk gaya kasual yang santai namun super manis, ikat sebagian rambut panjangmu ke belakang (half-up style) menggunakan *Coquette Satin Bow Clip* pink kami yang sedang sangat tren. Padukan dengan gelang rantai ganda *Double-Layer Starry Silver Chain Bracelet* untuk kilau kasual yang chic.";
      recommendedIds = ["jepitan-coquette-bow", "gelang-starry-double"];
    } else {
      title = "Y2K Playful Vibe 👾";
      description = "Rambut pendekmu akan tampak sangat playful dan kekinian! Berikan aksen jepit bintang perak *Y2K Retro Silver Star Clips* pada bagian samping poni rambut, lalu pasangkan dengan gelang manik *Y2K Pastel Beaded Charm Bracelet* untuk menyempurnakan gaya street-style kasualmu.";
      recommendedIds = ["jepitan-bintang-y2k", "gelang-beaded-y2k"];
    }
  } else if (occasion === "date") {
    if (hairLength === "pendek") {
      title = "Cute Korean Date Look 💖";
      description = "Tampil menggemaskan dan rapi saat kencan! Gunakan *Korean Puffy Bubble Headband* untuk memberikan volume instan yang manis pada rambut pendekmu. Padukan dengan kalung semanggi legendaris *Lucky Four-Leaf Clover Necklace* yang memikat hati.";
      recommendedIds = ["bando-puffy-bubble", "kalung-lucky-clover"];
    } else {
      title = "Elegant Romantic Muse 🌹";
      description = "Tampil memikat dengan tatanan rambut french twist menggunakan jepitan mutiara mewah *Elegant Pearl Claw Clip*. Lengkapi look romantis berkelas ini dengan kalung indah *Lucky Four-Leaf Clover Necklace* yang berkilau anggun.";
      recommendedIds = ["jepitan-pearl-claw", "kalung-lucky-clover"];
    }
  } else if (occasion === "kerja") {
    title = "Minimalist Professional 💼";
    description = "Gaya bersih, rapi, dan percaya diri untuk menunjang hari kerjamu. Gunakan *Classic Matte Claw Clip* untuk merapikan rambut ke belakang dalam french twist minimalis. Sempurnakan penampilan profesionalmu dengan *Minimalist Pearl Drop Necklace* yang bersahaja namun elegan.";
    recommendedIds = ["jepitan-minimalis", "kalung-pearl-drop"];
  } else if (occasion === "pesta") {
    title = "Glow of the Night ✨";
    description = "Siap menjadi sorotan utama di pesta spesial! Tata rambutmu dengan gaya updo berhiaskan *Elegant Pearl Claw Clip* bermutiara mewah, lalu pasangkan dengan *Double-Layer Starry Silver Chain Bracelet* perak berkilau yang memberikan nuansa glamor modern.";
    recommendedIds = ["jepitan-pearl-claw", "gelang-starry-double"];
  }

  return {
    title,
    description,
    recommendedProductIds: recommendedIds
  };
}
