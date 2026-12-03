/* ============================================================
   REGISTRATION FORM - questions, chapters and flow
   Edit this file to add / change questions. No other code needs touching.

   Chapter fields
     id        unique name
     title     shown to the user
     showIf    (optional) { key:'rental_destination', equals:'domestic' }
               -> chapter only appears when that answer matches (this is the branching)
     questions list (a chapter with an empty list is skipped automatically)

   Question fields
     key       unique id. If "col" is set, saved in that database column,
               otherwise saved inside the "answers" JSON (no database change needed!)
     label, type, required, placeholder, hint, maxLength, minLength
     type      text | tel | email | instagram | textarea | number | date |
               select | choice (cards, pick one) | multi (checkboxes)
     options   [{value,label,desc,icon}]  for select / choice / multi

   Example to add tomorrow (copy into the "domestic" chapter):
     {key:'pickup_date', label:'Tanggal ambil', type:'date', required:true},
   ============================================================ */
window.FORM_CONFIG = {
  chapters: [
    { id:'personal', title:'Informasi Pribadi', subtitle:'Data diri untuk keperluan penyewaan.',
      questions:[
        {key:'full_name', col:'full_name', label:'Nama Lengkap', type:'text', required:true, placeholder:'Sesuai KTP/identitas', maxLength:120, minLength:2, autocomplete:'name'},
        {key:'whatsapp', col:'whatsapp', label:'Nomor Kontak (WhatsApp)', type:'tel', required:true, placeholder:'08123456789', hint:'Kami menghubungi kamu lewat nomor ini.', autocomplete:'tel'},
        {key:'instagram', col:'instagram', label:'Username Instagram', type:'instagram', required:true, placeholder:'username', hint:'Tanpa tanda @.'},
        {key:'email', col:'email', label:'Alamat Email', type:'email', required:true, placeholder:'nama@email.com', maxLength:160, autocomplete:'email'},
        {key:'domicile', col:'domicile', label:'Domisili', type:'text', required:true, placeholder:'Kota / kabupaten tempat tinggal', maxLength:120, autocomplete:'address-level2'}
      ]},
    { id:'rental', title:'Jenis Sewa', subtitle:'Pilih tujuan pemakaian kamera. Pertanyaan selanjutnya menyesuaikan pilihanmu.',
      questions:[
        {key:'rental_destination', col:'rental_destination', label:'Tujuan Sewa', type:'choice', required:true, options:[
          {value:'domestic', label:'Dalam Negeri', desc:'Dipakai di dalam Indonesia. Mulai Rp115.000/hari.', icon:'🏝️'},
          {value:'international', label:'Luar Negeri', desc:'Dibawa ke luar negeri. Mulai Rp150.000/hari + deposit Rp1.000.000.', icon:'✈️'}]}
      ]},
    { id:'domestic', title:'Dalam Negeri', subtitle:'Detail sewa dalam negeri.',
      showIf:{key:'rental_destination', equals:'domestic'},
      questions:[ /* domestic questions go here (coming soon) */ ]},
    { id:'international', title:'Luar Negeri', subtitle:'Detail sewa luar negeri.',
      showIf:{key:'rental_destination', equals:'international'},
      questions:[ /* international questions go here (coming soon) */ ]}
  ]
};
