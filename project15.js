
function $(id) { return document.getElementById(id); }
var zhuce = $("input4");
var chongzhi = $("input5");
function cz() {
  $("input1").value = "";
  $("input2").value = "";
  $("input3").value = "";
}

zhuce.onclick = function (event) {
  var zhanghao = $("input1").value;
  var mima = $("input2").value;
  var mima2 = $("input3").value;

  if (zhanghao.length <= 6) {
    alert("用户名要大于六位数")
  }
  else if (mima.length <= 6) {
    alert("密码要大于六位数");
  }
  else if (mima2 !== mima) {
    alert("密码前后不一致")
  }
  else { alert("恭喜你注册成功") }
  event.preventDefault();
}
chongzhi.onclick = cz;

