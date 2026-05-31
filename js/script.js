/* 메인 화면 이모지 움직이는 js코드*/
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    } else {
      entry.target.classList.remove('visible'); 
    }
  });
}, {
  threshold: 0.3
});

document.querySelectorAll('.scroll-fade-up').forEach(el => {
  observer.observe(el);
});
 

/*works 창 띄우는 js코드*/

  $(document).ready(function(){
    $(".sa1").hide()
    $("#click1").click(function(){
      $(".sa1").show()
    })
    $(".closebut1").click(function(){
      $(".sa1").hide()
    })

  
    $(".sa2").hide()
    $("#click2").click(function(){
      $(".sa2").show()
    })
    $(".closebut2").click(function(){
      $(".sa2").hide()
    })

  
    $(".sa3").hide()
    $("#click3").click(function(){
      $(".sa3").show()
    })
    $(".closebut3").click(function(){
      $(".sa3").hide()
    })

  
    $(".sa4").hide()
    $("#click4").click(function(){
      $(".sa4").show()
    })
    $(".closebut4").click(function(){
      $(".sa4").hide()
    })

  });
  
  
/*프로젝트 애나메이션*/
document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll(".Group1 > div");

    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add("show");
            }, index * 150); // 순차 애니메이션 (0.15초 간격)
            observer.unobserve(entry.target); // 한 번만 실행되도록
          }
        });
      },
      {
        threshold: 0.2, // 요소가 20% 보이면 실행
      }
    );

    items.forEach((item) => observer.observe(item));
  });