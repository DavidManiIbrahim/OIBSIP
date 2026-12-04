// Photo credits. All images are from Wikimedia Commons under the licences shown.
// Creative Commons BY / BY-SA licences require attribution; keep these credits when reusing.

export type PhotoCredit = {
  file: string
  commonsTitle: string
  license: string
  author: string
}

export const photoCredits: PhotoCredit[] = [
  { file: 'profile.jpg', commonsTitle: 'Sadio Mane N*10 du Senegal (cropped).jpg', license: 'CC BY-SA 4.0', author: 'Wikimedia Commons contributor (see file page)' },
  { file: 'childhood.jpg', commonsTitle: 'Sadio Mané13.JPG', license: 'CC BY-SA 3.0', author: 'Wikimedia Commons contributor (see file page)' },
  { file: 'liverpool.jpg', commonsTitle: 'Klopp and Mane (34665528302).jpg', license: 'CC BY-SA 2.0', author: 'Flickr user (see file page)' },
  { file: 'senegal.jpg', commonsTitle: 'Sadio Mane France v Senegal 16 June 2026-329.jpg', license: 'CC BY-SA 4.0', author: 'Wikimedia Commons contributor (see file page)' },
  { file: 'gallery/01.jpg', commonsTitle: 'Liver-SM 2017 (11 cropped).jpg', license: 'CC BY-SA 3.0', author: 'Эдгар Брещанов (see file page)' },
  { file: 'gallery/02.jpg', commonsTitle: 'Trophée CAN (4).jpg', license: 'CC BY-SA 4.0', author: 'Wikimedia Commons contributor (see file page)' },
  { file: 'gallery/03.jpg', commonsTitle: 'Sadio Mané72.JPG', license: 'CC BY-SA 3.0', author: 'Wikimedia Commons contributor (see file page)' },
  { file: 'gallery/04.jpg', commonsTitle: 'Sadio Mané Senegal.jpg', license: 'CC BY-SA 3.0', author: 'Екатерина Лаут (see file page)' },
  { file: 'gallery/05.jpg', commonsTitle: 'Joueur du Senegal.jpg', license: 'CC BY-SA 4.0', author: 'Wikimedia Commons contributor (see file page)' },
  { file: 'gallery/06.jpg', commonsTitle: 'Consignes sénégalais.jpg', license: 'CC BY-SA 4.0', author: 'Wikimedia Commons contributor (see file page)' },
  { file: 'gallery/07.jpg', commonsTitle: 'Sadio Mane 2023 Al Nassr (cropped).jpg', license: 'CC BY 4.0', author: 'M. Reza Abbasi / Foad Ashtari (see file page)' },
  { file: 'gallery/08.jpg', commonsTitle: 'Sadio Mane64.JPG', license: 'CC0 (public domain dedication)', author: 'Wikimedia Commons contributor (see file page)' },
]

export const commonsUrl = (title: string) => `https://commons.wikimedia.org/wiki/File:${encodeURI(title.replace(/ /g, '_'))}`
