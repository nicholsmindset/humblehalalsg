// Location names and original guide titles keep their published spelling.
const ms: Record<string, string> = {
  "Curry puffs to take away. Look for unit 12, without a K.":
    "Karipap untuk dibungkus. Cari unit 12 tanpa huruf K.",
  "Pastries or a cake collection at the kiosk. Confirm collection time before setting off.":
    "Ambil pastri atau kek di kiosk. Sahkan waktu pengambilan sebelum bertolak.",
  "A sit-down option for a main course and ice cream on Level 1.":
    "Hidangan utama dan ais krim di restoran di Aras 1.",
  "Fried chicken on Level 1, near the other quick-service counters.":
    "Ayam goreng di Aras 1 berhampiran kaunter makanan segera yang lain.",
  "East Wing · local dishes two levels below ground.":
    "Sayap Timur · hidangan tempatan di B2.",
  "West Wing · Thai dishes for a shared meal.":
    "Sayap Barat · masakan Thai untuk dikongsi.",
  "West Wing · chicken on the ground floor.":
    "Sayap Barat · hidangan ayam di aras bawah.",
  "East Wing · Vietnamese noodles on Level 1.":
    "Sayap Timur · mi Vietnam di Aras 1.",
  "West Wing · a sit-down meal or ice cream on the same level as the play area.":
    "Sayap Barat · restoran dan ais krim di aras yang sama dengan taman permainan.",
  "A pancake to take away from the basement kiosk.":
    "Lempeng untuk dibungkus di kiosk aras bawah tanah.",
  "Curry puffs at kiosk K11. Keep the K in the unit number.":
    "Karipap di kiosk K11. Sertakan huruf K pada nombor unit.",
  "Fried chicken at the double unit on B1.":
    "Ayam goreng di dua unit bersebelahan di B1.",
  "A Korean meal on Level 4. Look for 33, not 33A.":
    "Masakan Korea di Aras 4. Cari unit 33, bukan 33A.",
  "Vietnamese noodles next door. This match is specific to unit 34.":
    "Mi Vietnam di sebelah. Semakan ini hanya untuk unit 34.",
  "Tabletop grill and hotpot. Confirm the seating window before booking.":
    "Gril meja dan steamboat. Sahkan tempoh makan sebelum menempah.",
  "The basement double unit for a family meal and ice cream.":
    "Dua unit bersebelahan di aras bawah tanah untuk seisi keluarga dan ais krim.",
  "Takeaway snacks on Level 1.": "Snek untuk dibungkus di Aras 1.",
  "Thai dishes to share, also on Level 1.":
    "Masakan Thai untuk dikongsi, juga di Aras 1.",
  "A hot plate at 35A. Include the letter when sending the unit.":
    "Hidangan plat panas di 35A. Sertakan huruf A apabila berkongsi nombor unit.",
  "A café meal in a separate basement unit. Hours at 100AM do not apply here.":
    "Kafe di unit berasingan di aras bawah tanah. Waktu operasi di 100AM tidak terpakai di sini.",
  "A takeaway counter on Level 1. Specify Pasir Ris Mall when collecting.":
    "Kaunter makanan untuk dibungkus di Aras 1. Nyatakan Pasir Ris Mall semasa mengambil pesanan.",
  "Coffee on Level 2. Confirm holiday service before an early trip.":
    "Kopi di Aras 2. Sahkan waktu operasi pada hari cuti sebelum datang awal.",
  "South Wing · cheesecake for collection.":
    "Sayap Selatan · ambil kek keju di sini.",
  "South Wing · coffee and tarts on the ground floor.":
    "Sayap Selatan · kopi dan tart di aras bawah.",
  "South Wing · a dessert stop upstairs.":
    "Sayap Selatan · pencuci mulut di tingkat atas.",
  "A takeaway kiosk on Level 1.": "Kiosk makanan untuk dibungkus di Aras 1.",
  "Family meals and ice cream on Level 2.":
    "Hidangan keluarga dan ais krim di Aras 2.",
  "Thai and Indonesian dishes for sharing on Level 5.":
    "Masakan Thai dan Indonesia untuk dikongsi di Aras 5.",
  "Between Bishan MRT and the bus interchange. Use B1 for the takeaway counters or Level 1 for a table.":
    "Antara MRT Bishan dengan pusat pertukaran bas. Ke B1 untuk bungkus atau Aras 1 untuk makan di restoran.",
  "Use Exit A at Punggol MRT. Check the East or West Wing before taking a lift.":
    "Gunakan Pintu Keluar A di MRT Punggol. Semak Sayap Timur atau Barat sebelum naik lif.",
  "Linked to Clementi MRT and the bus interchange. Takeaway counters are on B1, with restaurant options on levels 4 and 5.":
    "Bersambung dengan MRT Clementi dan pusat pertukaran bas. Ke B1 untuk bungkus atau Aras 4 dan 5 untuk restoran.",
  "Use Exit 1 at Marine Parade MRT for the mall. The station and the shopping centre have different names.":
    "Gunakan Pintu Keluar 1 di MRT Marine Parade. Nama stesen dan pusat beli-belah berbeza.",
  "Use Pasir Ris MRT. Set the meeting point to 7 Pasir Ris Central to avoid confusion with White Sands or Downtown East.":
    "Gunakan MRT Pasir Ris. Tetapkan tempat pertemuan di 7 Pasir Ris Central supaya tidak keliru dengan White Sands atau Downtown East.",
  "11am–10.30pm daily": "Setiap hari 11 pagi–10.30 malam",
  "11am–10pm daily": "Setiap hari 11 pagi–10 malam",
  "10am–9pm daily": "Setiap hari 10 pagi–9 malam",
  "10am–10pm daily": "Setiap hari 10 pagi–10 malam",
  "Listed as 24 hours. Confirm overnight access with the mall.":
    "Disenaraikan sebagai 24 jam. Sahkan laluan masuk pada waktu malam dengan pihak pusat beli-belah.",
  "11am–10pm, last order 9.30pm":
    "11 pagi–10 malam, pesanan terakhir 9.30 malam",
  "Listed hours 8am–9.30pm": "Waktu yang disenaraikan 8 pagi–9.30 malam",
  "11.30am–9.30pm · last order 9pm":
    "11.30 pagi–9.30 malam · pesanan terakhir 9 malam",
  "11.30am–10pm · last order 9.30pm":
    "11.30 pagi–10 malam · pesanan terakhir 9.30 malam",
  "Nasi lemak. Use the JP1 counter for an early takeaway.":
    "Nasi lemak. Singgah di kaunter JP1 untuk bungkus awal pagi.",
  "Daily from 7am": "Setiap hari mulai 7 pagi",
  "Scrambled eggs on sourdough from S$16.90 on the ordering menu. Check the dine-in price separately.":
    "Telur hancur dengan roti sourdough dari S$16.90 dalam menu pesanan. Semak harga makan di kedai.",
  "From 8am. Check the café’s closure notices.":
    "Mulai 8 pagi. Semak notis penutupan kafe.",
  "Meet for coffee on Level 2 by Pasir Ris MRT. Allow time to travel from the mall to Downtown East.":
    "Bertemu untuk minum kopi di Aras 2 dekat MRT Pasir Ris. Luangkan masa untuk ke Downtown East dari pusat beli-belah ini.",
  "Daily from 8am": "Setiap hari mulai 8 pagi",
  "Prawn vadai · S$1.60 on the online menu. Counter prices may differ.":
    "Vadai udang · S$1.60 dalam menu dalam talian. Harga di kaunter mungkin berbeza.",
  "Tue–Sun 8am–3.45pm. Check market cleaning dates.":
    "Selasa–Ahad, 8 pagi hingga 3.45 petang. Semak tarikh pembersihan pasar.",
  "A rice bowl for a savoury start. Use the PLQ Mall basement.":
    "Mulakan pagi dengan semangkuk nasi di aras bawah tanah PLQ Mall.",
  "Waffles on the public side of the airport. Allow time to clear immigration if connecting.":
    "Wafel di kawasan awam lapangan terbang. Jika transit, peruntukkan masa untuk pemeriksaan imigresen.",
  "A pastry for the train ride home or a cake for collection. Confirm the design and pickup time.":
    "Beli pastri untuk perjalanan pulang atau ambil kek tempahan. Sahkan reka bentuk dan waktu pengambilan.",
  "Daily from 8.30am": "Setiap hari mulai 8.30 pagi",
  "Use the weekend brunch menu. Weekday opening hours are different.":
    "Rujuk menu sarapan lewat hujung minggu. Waktu operasi hari biasa berbeza.",
  "Sat, Sun and public holidays · brunch 9am–4pm":
    "Sabtu, Ahad dan cuti umum · sarapan lewat dari 9 pagi hingga 4 petang",
  "DSP egg tarts · S$6.90 on the restaurant menu. Check the portion size before sharing.":
    "Tart telur DSP · S$6.90 dalam menu restoran. Semak jumlah hidangan sebelum berkongsi.",
  "Mon–Thu from 10.30am · Fri–Sun from 10am":
    "Isnin–Khamis mulai 10.30 pagi · Jumaat–Ahad mulai 10 pagi",
  "For late brunch only. The branch page lists an 11.30am opening, so confirm the breakfast menu before travelling.":
    "Untuk sarapan lewat sahaja. Laman cawangan menyatakan kedai dibuka pada 11.30 pagi. Sahkan menu dahulu.",
  "Listed hours 11.30am–9.30pm":
    "Waktu yang tertera ialah 11.30 pagi hingga 9.30 malam",
  "Kampong Gelam on foot": "Berjalan kaki di Kampong Gelam",
  "Start at Bugis MRT and finish on Arab Street. Plan a breakfast and a walk around Sultan Mosque.":
    "Bermula di MRT Bugis dan berakhir di Arab Street. Sarapan dan bersiar-siar di sekitar Masjid Sultan.",
  "Start at Sultan Mosque": "Mulakan di Masjid Sultan",
  "Walk towards the mosque from Bugis MRT to get your bearings.":
    "Dari MRT Bugis, berjalan ke arah masjid sebagai panduan.",
  "Breakfast on Arab Street": "Sarapan di Arab Street",
  "Look for number 34 for shakshouka or French toast.":
    "Cari nombor 34 untuk shakshouka atau roti bakar Perancis.",
  "Finish near the mosque": "Akhiri perjalanan dekat masjid",
  "Check visitor arrangements before entering Sultan Mosque.":
    "Semak peraturan pelawat sebelum memasuki Masjid Sultan.",
  "Geylang Serai by floor": "Geylang Serai mengikut aras",
  "Start at 1 Geylang Serai. Check the market cleaning dates in the guide before setting out.":
    "Bermula di 1 Geylang Serai. Semak tarikh pembersihan pasar dalam panduan sebelum bertolak.",
  "Upstairs for fried rice": "Nasi goreng di tingkat atas",
  "On Level 2, use the stall number to find TAKDeNAMA.":
    "Di Aras 2, cari TAKDeNAMA melalui nombor gerainya.",
  "A snack for the walk": "Kudapan untuk perjalanan",
  "Look along the same floor for the prawn vadai counter.":
    "Cari kaunter vadai udang di aras yang sama.",
  "Downstairs for noodles": "Mi di tingkat bawah",
  "If the food centre is closed, check the separate eating house and confirm service at the stall.":
    "Jika pusat makanan ditutup, periksa kedai makan berasingan di bawah dan tanya sama ada gerai masih dibuka.",
  "Paya Lebar across three malls": "Tiga pusat beli-belah di Paya Lebar",
  "Use the station as your meeting point. Choose one main, then meet for dessert.":
    "Bertemu di stesen. Pilih satu hidangan utama, kemudian berkumpul untuk pencuci mulut.",
  "A bowl at PLQ": "Semangkuk nasi di PLQ",
  "Start on B1 if you want beef and rice.":
    "Mulakan di B1 untuk nasi daging lembu.",
  "Fish soup at the Square": "Sup ikan di Paya Lebar Square",
  "For a lighter alternative, find stall 3 in Bagus.":
    "Jika mahu hidangan ringan, cari gerai 3 di Bagus.",
  "Ice cream at SingPost Centre": "Aiskrim di SingPost Centre",
  "Follow the signs for Exit A, then head to Level 2.":
    "Ikut papan tanda ke Pintu Keluar A, kemudian ke Aras 2.",
  "Use the Somerset end of the shopping belt for 313.":
    "Gunakan stesen Somerset untuk ke 313.",
  "Enter on B2 from the train. The two takeaway counters are on this level.":
    "Dari MRT, masuk melalui B2. Kedua-dua kaunter bungkus ada di aras ini.",
  "Choose Woodlands for Causeway Point, or Yishun for Northpoint.":
    "Pilih Woodlands untuk Causeway Point atau Yishun untuk Northpoint.",
  "Use the branch name to distinguish it from nearby Tampines Mall.":
    "Semak nama cawangan supaya tidak terkeliru dengan Tampines Mall yang berdekatan.",
  "Allow for the short walk from City Hall.":
    "Peruntukkan masa untuk berjalan dari City Hall.",
  "Leave extra time to reach IMM from the station.":
    "Peruntukkan masa tambahan untuk ke IMM dari stesen.",
  "Use ION as your starting point on Orchard Road.":
    "Mulakan perjalanan di Orchard Road dari ION.",
  "JEM is beside the station. Include the mall name when sharing a unit.":
    "JEM terletak di sebelah stesen. Sertakan nama pusat beli-belah apabila berkongsi nombor unit.",
  "Jewel is on the public side. Allow for immigration if you are connecting.":
    "Jewel terletak di kawasan awam. Jika transit, peruntukkan masa untuk pemeriksaan imigresen.",
  "Check the wing before the floor. JP1 and JP2 both have a basement.":
    "Semak bahagian bangunan sebelum aras. JP1 dan JP2 kedua-duanya mempunyai aras bawah tanah.",
  "Compare Marina Square with neighbouring Suntec City.":
    "Bandingkan Marina Square dengan Suntec City di sebelahnya.",
  "NEX sits above the interchange.": "NEX terletak di atas stesen pertukaran.",
  "Confirm the wing and floor with your group.":
    "Sahkan bahagian bangunan dan aras bersama kumpulan anda.",
  "For chicken rice or fish soup, check the stall number inside Bagus.":
    "Untuk nasi ayam atau sup ikan, semak nombor gerai di Bagus.",
  "Start here for the eastern end of Orchard Road.":
    "Mulakan di sini untuk bahagian timur Orchard Road.",
  "Compare a basement beef bowl with Thai dishes upstairs.":
    "Bandingkan nasi daging lembu di bawah dengan hidangan Thai di tingkat atas.",
  "Choose the mall above the station for a quick meeting.":
    "Pilih pusat beli-belah di atas stesen untuk pertemuan singkat.",
  "Take Exit A for SingPost Centre.":
    "Gunakan Pintu Keluar A untuk ke SingPost Centre.",
  "Agree on the tower or unit before walking over.":
    "Sepakati menara atau nombor unit sebelum bertolak.",
  "Check the mall name before crossing to the other centres.":
    "Semak nama pusat beli-belah sebelum menyeberang.",
  "Compare the three shopping centres near the MRT.":
    "Bandingkan tiga pusat beli-belah berdekatan MRT.",
  "Choose the exact restaurant before heading to the waterfront.":
    "Pilih restoran sebelum berjalan ke tepi laut.",
  "Compare the restaurants at Westgate with those at JEM.":
    "Bandingkan restoran di Westgate dan JEM.",
  "Use Sultan Mosque as a landmark on the walk to the cafés.":
    "Gunakan Masjid Sultan sebagai mercu tanda dalam perjalanan ke kafe.",
  "Hokkaido ramen in the North Wing. Use the basement unit number when meeting friends.":
    "Ramen Hokkaido di North Wing. Kongsi nombor unit aras bawah tanah apabila berjumpa kawan.",
  "Korean grill and hotpot at one table. Ask which buffet tier includes your preferred cuts.":
    "Panggang Korea dan steamboat di meja yang sama. Tanya pakej bufet yang merangkumi potongan daging pilihan anda.",
  "Lava stone steak. Ask about the weight and included sides before comparing prices.":
    "Stik atas batu lava. Semak berat dan hidangan sampingan sebelum membandingkan harga.",
  "Use stall 49. Confirm the minimum weight and separate meat and vegetable rates before filling your bowl.":
    "Cari gerai 49. Sahkan berat minimum serta kadar daging dan sayur sebelum mengisi mangkuk.",
  "Curry puffs": "Karipap",
  "Nasi lemak": "Nasi lemak",
  "Thai dishes to share": "Hidangan Thai untuk dikongsi",
  "Fishball noodles": "Mi bebola ikan",
  "Family meals and ice cream": "Hidangan keluarga dan aiskrim",
  "Prata before a swim": "Prata sebelum berenang",
  "Chicken, steak or seafood": "Ayam, stik atau makanan laut",
  "Hot meals and ice cream": "Hidangan panas dan aiskrim",
  "Nasi goreng": "Nasi goreng",
  "Prawn vadai": "Vadai udang",
  "Chicken rice at Mr Teh Tarik": "Nasi ayam di Mr Teh Tarik",
  "Stall 1 at Mr Teh Tarik": "Gerai 1 di Mr Teh Tarik",
  "Burgers and waffles": "Burger dan wafel",
  "Roast chicken": "Ayam panggang",
  "Indonesian dishes": "Masakan Indonesia",
  "Peri-peri chicken": "Ayam peri-peri",
  "Mains and dessert": "Hidangan utama dan pencuci mulut",
  "Beef bowls": "Nasi daging lembu",
  "Bagus, stall 9": "Bagus, gerai 9",
  "Bagus, stall 3": "Bagus, gerai 3",
  "Takeaway counter": "Kaunter bungkus",
  "Hakka lei cha": "Lei cha Hakka",
  "Mains and ice cream": "Hidangan utama dan aiskrim",
  "Family day at Downtown East": "Hari keluarga di Downtown East",
  "Start by Pasir Ris MRT and meet again at E!Hub after the swim.":
    "Bermula di MRT Pasir Ris dan bertemu semula di E!Hub selepas berenang.",
  "Before the swim": "Sebelum berenang",
  "Meet on Level 2 of Pasir Ris Mall for coffee. Downtown East is a separate stop.":
    "Bertemu untuk minum kopi di Aras 2 Pasir Ris Mall. Downtown East di lokasi lain.",
  "At the park": "Di taman air",
  "Check the opening hours and ask about re-entry before leaving for lunch.":
    "Semak waktu operasi dan tanya tentang cara masuk semula sebelum keluar makan tengah hari.",
  "Dinner after the park": "Makan malam selepas ke taman air",
  "Meet at E!Hub on Level 2 for a meal or ice cream.":
    "Bertemu di Aras 2 E!Hub untuk makan atau menikmati aiskrim.",
  "Meeting an arrival at Jewel": "Menyambut ketibaan di Jewel",
  "Keep the meal on the public side, especially if part of the group is not travelling.":
    "Pilih tempat makan di kawasan awam, terutamanya jika ada yang tidak menaiki penerbangan.",
  "An early arrival": "Ketibaan awal",
  "Head to B2 for waffles and check the current opening time before leaving home.":
    "Ke B2 untuk wafel. Semak waktu operasi sebelum keluar rumah.",
  "A sit-down lunch": "Makan tengah hari di restoran",
  "Meet on Level 1 for roast chicken near the Terminal 1 connection.":
    "Bertemu di Aras 1 untuk ayam panggang dekat laluan ke Terminal 1.",
  "Before your flight": "Sebelum penerbangan",
  "Only travellers who can enter departure transit can reach the terminal prayer rooms.":
    "Hanya penumpang yang boleh memasuki kawasan transit pelepasan dapat menggunakan bilik solat di sana.",
  "Weekend brunch in the city": "Sarapan lewat hujung minggu di bandar",
  "Pick one brunch spot before noon. Keep a second option for a late start.":
    "Pilih satu tempat sebelum tengah hari. Sediakan pilihan kedua jika terlewat.",
  "Start at Bugis": "Mulakan di Bugis",
  "Meet on Arab Street for eggs on sourdough.":
    "Bertemu di Arab Street untuk telur dengan roti sourdough.",
  "A later table": "Pilihan lebih lewat",
  "For a later start near Somerset, try dim sum at The Centrepoint instead.":
    "Jika bermula lewat dekat Somerset, cuba dim sum di The Centrepoint.",
  "After brunch": "Selepas sarapan",
  "If you chose Somerset, follow Orchard Road towards Dhoby Ghaut.":
    "Jika memilih Somerset, ikut Orchard Road ke arah Dhoby Ghaut.",
};
export function localCopy(lang: string, value: string) {
  return lang === "ms" && Object.hasOwn(ms, value) ? ms[value] : value;
}
