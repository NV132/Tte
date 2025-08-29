document.getElementById('saveContactBtn').addEventListener('click', function() {
    // 여기에 저장할 연락처 정보를 입력하세요.
    const vCardData = `BEGIN:VCARD
VERSION:3.0
FN:김영업
TEL:+82-10-1234-5678
EMAIL:kim.sales@example.com
ORG:미래 영업 컨설팅
TITLE:총괄 본부장
END:VCARD`;

    // vCard 데이터를 base64로 인코딩하여 URI를 만듭니다.
    const encodedData = btoa(unescape(encodeURIComponent(vCardData)));
    const uri = `data:text/vcard;charset=utf-8;base64,${encodedData}`;

    // 이 코드가 핵심입니다. 브라우저가 파일을 다운로드하는 대신
    // 바로 연락처 추가 화면을 띄우게 만듭니다.
    window.location.href = uri;
});
