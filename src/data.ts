import Papa from 'papaparse';

export interface Booking {
  id: string;
  date: string;
  email: string;
  listing: string;
  bookingId: string;
  name: string;
  guests: string;
  telephone: string;
  arrival: string;
  extraInfo: string;
  instructions: string;
  whatsapp: string;
}

export const fetchBookings = async (): Promise<Booking[]> => {
  const sheetUrl = 'https://docs.google.com/spreadsheets/d/1M2ws1znr6HiV3iq8FZ0S8u7CTAUSblkmPDB4J4qPNn0/export?format=csv';
  
  return new Promise((resolve, reject) => {
    Papa.parse(sheetUrl, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const parsedBookings = results.data.map((row: any, index: number) => ({
          id: row['Booking ID'] || `row-${index}`,
          date: row['Date'] || '',
          email: row['Email'] || '',
          listing: row['Listing'] || '',
          bookingId: row['Booking ID'] || '',
          name: row['Name'] || '',
          guests: row['Guests'] || '',
          telephone: row['Telephone'] || '',
          arrival: row['Arrival'] || '',
          extraInfo: row['Extra Info'] || '',
          instructions: row['Instructions'] || '',
          whatsapp: row['WhatsApp'] || ''
        }));
        resolve(parsedBookings);
      },
      error: (error: any) => {
        reject(error);
      }
    });
  });
};

export const houseLinks: Record<string, string> = {
  "ΒΗΡΩΣΣΟΥ": "https://drive.google.com/drive/folders/1VF5gOX2okC9EZuYbW7gz-TDwRIDL1Ym6?usp=sharing",
  "ΒΙΛΑ ΖΗΠΑΡΙ": "https://drive.google.com/drive/folders/1L577ydL1AEZuXm89ef9KcNrX4-igvPJ7?usp=drive_link",
  "KΥΔΩΝΙΩΝ 1": "https://drive.google.com/drive/folders/1rDTIMyJA1U6MTWynpl3G7xnaKC_t4Qr7?usp=drive_link",
  "ΚΥΔΩΝΙΩΝ 2": "https://drive.google.com/drive/folders/1u-57QLH3F-J7zJm8jSWi8-DXPuGzln1Z",
  "ΚΥΔΩΝΙΩΝ 3": "https://drive.google.com/drive/folders/1Urd_9GvgzQoyWcf52H4dOoHOK0kkSiYR?usp=drive_link",
  "ΜΗΤΡ.ΝΑΘΑΝΑΗΛ ΠΙΣΩ": "https://drive.google.com/drive/folders/1bMCofLj_eV9juyk4SEA16srwq8Xq_5IT?usp=drive_link",
  "ΑΣΩΜΑΤΟΣ ΜΙΚΡΟ": "https://drive.google.com/drive/folders/1aPDE_FBi5zjPdhF6inxC7R8UeqsisrNh?usp=drive_link",
  "ΣΠΕΤΣΩΝ 28": "https://drive.google.com/drive/folders/1wBY2X-EPyZvv0sMKx6NF_IoIi9VLHdc9?usp=drive_link",
  "ΚΑΝΑΡΗ 50": "https://drive.google.com/drive/folders/1BEhdT2VDM_1BMHF64u8O80iAUza2E39W?usp=drive_link",
  "ΕΘΕΛΟΝΤΩΝ ΠΟΛΕΜΙΣΤΩΝ": "https://drive.google.com/drive/folders/1Hq4QVnwTJry804T-T5NjN1pNLN92MSXP?usp=drive_link", // Note: Zoe and Nicole share the same listing name in the CSV
  "ΑΒΕΡΩΦ 51": "https://drive.google.com/drive/folders/1XfS17GDl3XdISgwCHQY3QkAhzJS6ip5A?usp=drive_link",
  "ΠΑΠΑΝΑΣΤΑΣΙΟΥ 5 1ΟΣ ΟΡΟΦΟΣ": "https://drive.google.com/drive/folders/1Y-ArI0NE0Pa_WU18HMVFHOSrWyhnp76j?usp=drive_link",
  "CAMPO ALOE": "https://drive.google.com/drive/folders/1hK0cy8agtakJ9MkMimdEPykWUc0Ym7sP?usp=drive_link",
  "CAMPO DAPHNE": "https://drive.google.com/drive/folders/1lLOdRSTJ6ZSkB_Z2pkjFJwea1zcSNvBK?usp=drive_link",
  "CAMPO ELIA": "https://drive.google.com/drive/folders/18XjJCUDU8ujaaAWbGszIVYzK2O1syRK1?usp=drive_link",
  "CAMPO LEVANTA": "https://drive.google.com/drive/folders/1pVSWC3eCY5JpfumP2xInO1Wjq3YpcjOE?usp=drive_link",
  "CAMPO MAGNOLIA": "https://drive.google.com/drive/folders/1U9hRMoViZFzdfpLf8eHj2aIoG7xWozwO?usp=drive_link",
  "ΑΛΙΚΑΡΝΑΣΣΟΥ 88": "https://drive.google.com/drive/folders/1kUqh67z9pGYYeLDUWEnynokGUtP4E_38?usp=drive_link",
  "ΚΑΡΔΑΜΑΙΝΑ 3ΗΣ ΣΕΠΤΕΜΒΡΙΟΥ": "https://drive.google.com/drive/folders/1kPM9ExFzONxzaCJQvdJKUkrI9ZJg3wZL?usp=drive_link",
  "ΙΠΠΟΚΡΑΤΟΥΣ 22": "https://drive.google.com/drive/folders/10QwUbfclyy9LiBF5M5ssFbKh43gQcC8c?usp=drive_link",
  "ΕΠΙΧΑΡΜΟΥ 3 ΠΑΝΩ": "https://drive.google.com/drive/folders/1V8g0qTL2aOD4Ic2zDxbbj4OWHVlFuoNw?usp=drive_link",
  "ΜΠΟΥΜΠΟΥΛΙΝΑΣ 6 2ΟΣ": "https://drive.google.com/drive/folders/1YnJ9NeGAiKjqCNllBn6_wRmqX_y18FfI?usp=drive_link",
  "ΒΕΝΙΖΕΛΟΥ 56": "https://drive.google.com/drive/folders/1Eo3cu0_XysdYKOyt_wGs6c2PgQ6TbCpU?usp=drive_link",
  "ΜΠΟΥΜΠΟΥΛΙΝΑΣ 6 1ΟΣ": "https://drive.google.com/drive/folders/1irWn6ltHdKcRMbD5JxN1JSKm-idhF4BF?usp=drive_link",
  "ΚΑΡΔΑΜΑΙΝΑ ΡΟΔΟΥ": "https://drive.google.com/drive/folders/1u-QQrNhlqCE_YbDHh4wQcbHWxSc0sLH6?usp=drive_link",
  "CAMPO EUCALYPTUS": "https://drive.google.com/drive/folders/110TjdYxsNBg_CV43Y82PKV-IaA8GO5OL?usp=drive_link",
  "AΒΕΡΩΦ 82": "https://drive.google.com/drive/folders/1O8o9uteNfwqrGSR_rKe1ggSpkiTBLTeV?usp=drive_link",
  "ΒΙΛΑ ΠΑΝΩ ΑΠΟ AEGEAN VIEW": "https://drive.google.com/drive/folders/18Z6TJtYzDt6DLk9VgEoWZPzgSInYWZe0?usp=drive_link",
  "ΜΗΤΡ.ΝΑΘΑΝΑΗΛ ΜΠΡΟΣΤΑ": "https://drive.google.com/drive/folders/1Hww5pKGmGDJWaldWldt1zg-yS9iLD2OL?usp=drive_link",
  "ΜΗΤΡ. ΖΑΧΑΡΙΑ 28": "https://drive.google.com/drive/folders/1HztG2jt2qDqtDtVWuKW32wgsfhF0zLHT?usp=drive_link", // A1
  "MEGA ΨΑΛΙΔΙ": "https://drive.google.com/drive/folders/1JyXS7y_i2NXGCG2iWCuMPap-9mIA7xAI?usp=drive_link", // 101
  "ΜΠΟΥΜΠΟΥΛΙΝΑΣ 4 ΤΖΑΚΟΥΖΙ": "https://drive.google.com/drive/folders/1mTsvyVr-hfZO9zvbBZTKJpdnzFtPsbgQ?usp=drive_link",
  "ΑΓΙΟΣ ΙΩΑΝΝΗΣ": "https://drive.google.com/drive/folders/1K0mqrb4YnBlRsiPGJeuDJZHaG6WYGO43?usp=drive_link",
  "ΚΟΛΟΚΟΤΡΩΝΗ": "https://drive.google.com/drive/folders/1U2n8WVCK5XAQK0a2BXyOFMdNHvwMqKIp?usp=drive_link",
  "ΒΙΛΑ ΚΕΦΑΛΟΣ": "https://drive.google.com/drive/folders/1204y41uNYhjRxoDaK2c5-NW_1k7VUlCj?usp=drive_link",
  "ΤΙΓΚΑΚΙ KING SIZE": "https://drive.google.com/drive/folders/1lr0D1roWE9dKwj-9hxSUI2mtJu6j70Jk?usp=drive_link",
  "ΑΣΩΜΑΤΟΣ ΜΕΓΑΛΟ": "https://drive.google.com/drive/folders/18Sv33j8eC2seUBtSmA4GuBfQF7KIvcG_?usp=drive_link",
  "ΣΟΦΟΚΛΗ ΒΕΝΙΖΕΛΟΥ 78": "https://drive.google.com/drive/folders/1xtORzqS4BKZTj9t6laikCTitJS5JKOnd?usp=drive_link",
  "ΧΑΛΚΩΝΟΣ 18": "https://drive.google.com/drive/folders/1UpBbqk4_vbCNfIvnKA1o23hGLeuYNWO1?usp=drive_link",
  "ΝΙΣΥΡΙΟΥ": "https://drive.google.com/drive/folders/1WtVvZOyBNBBLwyIe5WlkHyuVop-f99li?usp=drive_link", // Elpis
  "ΠΙΣΩ ΑΠΟ ΓΗΡΟΚΟΜΕΙΟ": "https://drive.google.com/drive/folders/1sadA13dlRyuJeNxwGyFdQ9l0D5bi8VhX?usp=drive_link",
  "ΑΜΑΝΙΟΥ": "https://drive.google.com/drive/folders/1P0tLqBY3S35MP9zECSKtjMv3fjBBS3RC?usp=drive_link",
  "ΜΠΟΥΜΠΟΥΛΙΝΑΣ 6 ΙΣΟΓΕΙΟ": "https://drive.google.com/drive/folders/12amL1B86zqatB4fGvV_4dLRo9Hon6HuP?usp=drive_link",
  "ΗΡΩΝΔΑ": "https://drive.google.com/drive/folders/1HkhbO0mWoRNmrRkxNjRCInqcXRnmj6P-?usp=drive_link",
  "ΒΙΛΑ ΨΑΛΙΔΙ": "https://drive.google.com/drive/folders/1eF2buWh2cacwezePHMe0nIU1YGa6ZXtn?usp=drive_link",
  "ΑΒΕΡΩΦ 12 1ΟΣ": "https://drive.google.com/drive/folders/162DzCUQOW_lySfr3UQSSiO9JGZUce0Xz?usp=drive_link",
  "ΑΒΕΡΩΦ 12 2ΟΣ": "https://drive.google.com/drive/folders/1gPL37wvvI72gYc3FXc2Cm51RzbWNUsdM?usp=drive_link",
  "ΕΠΙΧΑΡΜΟΥ 3 ΚΑΤΩ": "https://drive.google.com/drive/folders/1zxkMO19O_KJJKMVW8DbVSpkDOf6lsWdV?usp=drive_link",
  "Stella Marris A1": "https://drive.google.com/drive/folders/1kInkVel1STxvFPLrVX8x6ZG7ETrNNClH?usp=drive_link",
  "Stella Marris A2": "https://drive.google.com/drive/folders/1quaGCsMtasYurzGFvmNIpkvHOrBT5ezF?usp=drive_link",
  "Stella Maris B1": "https://drive.google.com/drive/folders/12YWvqCbzVWqxFFOeM-p7R_O9INxLjk7j?usp=drive_link",
  "Stella Maris B2": "https://drive.google.com/drive/folders/15sLaNRV883FhVYWctjOvhaTyqOE9vrOd?usp=drive_link",
  "Stella Maris B3": "https://drive.google.com/drive/folders/1YMDb75ZUqLph_O9-R_QEerZ4Ow1EL8RK?usp=drive_link",
  "Stella Maris C1": "https://drive.google.com/drive/folders/1lpIFcIq3JLoh-4cLBN3RjXWkQQqNcWTG?usp=drive_link",
  "Stella Maris C2": "https://drive.google.com/drive/folders/1XwbGuQT5HKxrGG1xms_b7e7mW5jdGkzS?usp=drive_link",
  "Stella Maris C3": "https://drive.google.com/drive/folders/1bDkUcHbPw8CKy2oMFZSwFpb7dzqePuSA?usp=drive_link",
  "Stella Maris D1": "https://drive.google.com/drive/folders/19ErCCC6fTXXJIppuaBaQuYx4Xz3jkCtl?usp=drive_link",
  "Stella Maris D2": "https://drive.google.com/drive/folders/1xy30LouBXI1cEdqnwOotqPz7VML2MDGq?usp=drive_link",
  "ΛΑΜΠΗ": "https://drive.google.com/drive/folders/1nLJ4d0IqdzE3h8lRj2MMiPbqrhg_cW2E?usp=drive_link",
  "ΚΑΡΔΑΜΑΙΝΑ 25ΗΣ ΜΑΡΤΙΟΥ ΜΙΚΡΟ": "https://drive.google.com/drive/folders/1vDxU4hl96LiUBMx3Z4k2fRJQmkLTDwj9?usp=drive_link",
  "ΑΒΕΡΩΦ ΣΥΝΤΡΙΒΑΝΙ": "https://drive.google.com/drive/folders/1Loq54lRGraCwzNPUKGm_62PDHSH-36Bz?usp=drive_link",
  "ΑΒΕΡΩΦ 24 SAND": "https://drive.google.com/drive/folders/1isNapMUMCujCFHr8pcOIsbGCbNc1zZMd?usp=drive_link",
  "ΑΒΕΡΩΦ 24 STONE": "https://drive.google.com/drive/folders/1VoqqSZSUa-pKtf8VBQfH7UBACAnBuhwb?usp=drive_link",
  "ΑΒΕΡΩΦ 24 SHELL": "https://drive.google.com/drive/folders/1h92_eu1j6AH5iIW5Xtfia9qdmR3v5NB5?usp=drive_link",
  "ΓΙΑΝΝΙΩΤΙΚΟ": "https://drive.google.com/drive/folders/1YCquLm7KDt6L2Xswmw7UCKz3uXrsvPFe?usp=drive_link",
  "ΜΠΟΥΜΠΟΥΛΙΝΑΣ 13": "https://drive.google.com/drive/folders/1c5luHQp4OWM9RYWHyCmUcrk2oNEozRC2?usp=drive_link",
  "ΚΑΡΔΑΜΑΙΝΑ 25ΗΣ ΜΑΡΤΙΟΥ": "https://drive.google.com/drive/folders/1X_lRg1sjdT5SqvTzYgqQ0UHj-th2BV0C?usp=drive_link",
  "ΠΑΠΑΝΑΣΤΑΣΙΟΥ ΦΥΛΑΚΕΣ": "https://drive.google.com/drive/folders/1b8gNhJtG5ekDq5pc1mIgp50jkYRk39ix?usp=drive_link",
  "ΖΗΠΑΡΙ ΑΡΤΕΜΙΣΙΑΣ": "https://drive.google.com/drive/folders/10z0h5FfKgISB85lrAWekWpzrNp5JT9S_?usp=drive_link",
  "ΒΙΛΑ ΤΙΓΚΑΚΙ": "https://drive.google.com/drive/folders/1co_1FXcf2RhADT_B31z-wtqz_sqZCik-?usp=drive_link",
  "ΚΑΡΔΑΜΑΙΝΑ ΜΙΚΡΟ": "https://drive.google.com/drive/folders/1OBkbkKS6mfYL91Vlc7bJiNQaEshK6mtn?usp=drive_link",
  "ΑΡΙΣΤΩΝΟΣ 4": "https://drive.google.com/drive/folders/1kHyhCk95lwljZQ9gaCkamfJSKYBcjtur?usp=drive_link",
  "ΠΑΠΑΝΑΣΤΑΣΙΟΥ ΙΣΟΓΕΙΟ": "https://drive.google.com/drive/folders/1jJLmUaQqMCktiCYuLIez6ZMNHYm0b5kG?usp=drive_link",
  "ΒΙΛΑ ΚΑΡΔΑΜΑΙΝΑ": "https://drive.google.com/drive/folders/1aXGnYgSLI8VvbeTIlW1ggloh7Rk2vqiE?usp=drive_link",
  "ΚΕΦΑΛΟΣ": "https://drive.google.com/drive/folders/1I0TYQgWt0g9xvcR-qjzq8oHLzIIgU5d4?usp=drive_link", // Studio C
  "ΙΕΡΟΥ ΛΟΧΟΥ 3": "https://drive.google.com/drive/folders/1QNDaUagkOLVDZLVl5aQWVf8r_S0Rc7yn?usp=drive_link",
  "ΖΗΠΑΡΙ ΜΠΟΥΜΠΟΥΛΙΝΑΣ": "https://drive.google.com/drive/folders/1z4mZST8K_xjbumm2inML-HNaC0Zh9nRn?usp=drive_link",
  "ΑΝΤΙΜΑΧΕΙΑ": "https://drive.google.com/drive/folders/1alPXRKafx0CMT4dM09UTTYcFw7gk_KIu?usp=drive_link",
  "ΗΡΟΔΟΤΟΥ": "https://drive.google.com/drive/folders/1iCrysBFjtBSlXyOc3nQz2dqZssqkBlGC?usp=drive_link",
  "ΜΑΡΜΑΡΙ": "https://drive.google.com/drive/folders/1_HhpX3-wYIEAj8ZK7FCOIMoC53A4YDcw?usp=drive_link",
  "ΘΕΜΙΣΤΟΚΛΕΟΥΣ 41": "https://drive.google.com/drive/folders/1LGz82OiNguBjppAWnXu7ydZXg-cMdu51?usp=drive_link"
};
