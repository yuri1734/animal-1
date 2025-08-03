$(function(){

  const openButtons = document.querySelectorAll(".openBtn")
const closeButtons = document.querySelectorAll(".closeBtn")

openButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.target
    const popup = document.getElementById(targetId)
    popup.classList.remove("hide")
  })
})

closeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const popup = btn.closest(".popup")
    popup.classList.add("hide")
  })
})


    $('.multiple-items').slick({
        infinite: true,
        dots: true,
        centerMode: true,
        centerPadding: "20%",
        autoplay: true,

      });

      console.log("こんにちは");

      $('#comment-submit').on('click', function() {
        var comment = $('#comment-input').val(); // 入力されたコメントを取得
    
        if(comment.trim() !== "") { // 空じゃなければ
          $('.comment-area').append('<p>' + comment + '</p>'); // コメントエリアに追加
          $('#comment-input').val(''); // 入力欄を空にする
        }
      });

　// 各ポップアップごとにコメント送信処理
$('.comment-submit').on('click', function () {
  const input = $(this).siblings('.comment-input'); // 同じpopup内のinput
  const comment = input.val().trim();

  if (comment !== '') {
    const commentArea = $(this).closest('.popup-content').find('.comment-area');
    commentArea.append($('<p>').text(comment)); // 安全なテキスト追加
    input.val(''); // 入力欄を空に
  }
});

});

