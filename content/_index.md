<h1>
    「人生路上難免迷茫，<br>
    盡力做好自己就好。」
</h1>
<p id="home-greeting">記得好好照顧自己喔！</p>
<script>
  const now = new Date().getHours();
  const greeting = document.getElementById("home-greeting");
  greeting.textContent =
    now < 6 || now > 22 ? "夜已深，記得早點睡喔！" :
    now < 12 ? "早安，記得吃早餐喔！" :
    now < 17 ? "午安，記得吃午餐喔！" :
    now < 21 ? "晚安，記得吃晚餐喔！" :
    "辛苦了，早點休息吧！";
</script>

---

