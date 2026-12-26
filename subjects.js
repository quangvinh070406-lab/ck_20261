/* Danh sách môn học. Để thêm môn mới:
   1) tạo file data-<id>.js có dạng  window.SUBJECT_DATA={"chapters":[{"id":1,"title":"..."}],"questions":[{...}]};
      (mỗi câu: n (số thứ tự 1..N liên tục), id, ch, stem, opts:[{k,t,img:[]}], imgs:[], ans:["A"], multi, ver, note)
   2) thêm một dòng vào mảng bên dưới. */
window.SUBJECTS=[
  {id:'it3180',name:'IT3180 – Nhập môn Công nghệ phần mềm',short:'IT3180',file:'data-it3180.js'},
  {id:'ktt',name:'IT4593 – Kỹ thuật truyền thông',short:'IT4593',file:'data-ktt.js'},
  {id:'xltn',name:'IT4172 – Xử lý tín hiệu',short:'IT4172',file:'data-xltn.js',unit:'Bài'},
  {id:'android',name:'IT4785 – Lập trình di động (Android)',short:'IT4785',file:'data-and.js',unit:'Phần',math:false},
  {id:'it3120',name:'IT3120 – Phân tích và thiết kế hệ thống',short:'IT3120',file:'data-it3120.js'},
  {id:'it4409',name:'IT4409 – Công nghệ web và dịch vụ trực tuyến',short:'IT4409',file:'data-it4409.js',math:false}
];
