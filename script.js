const divMsg = document.getElementById("msgId")
const userbaza = "MirAziz"
var user = document.getElementById("nameId")
var pass = document.getElementById("passId")
var txt = document.getElementById("txtid")
var stat = "other";
var ism="";
const supApi = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0enRwY25vd3NxeXJ0ZmNoYXhoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUwNTkyODgsImV4cCI6MjA3MDYzNTI4OH0.PaoBK9e4yY-W1em2-J0_NwDfDHPMeHco3modp1UI9aA";
const supUrl = "https://ltztpcnowsqyrtfchaxh.supabase.co";
const sardor = supabase.createClient(supUrl, supApi);
async function sendMessage() {
    var vaqt = new Date().toTimeString().slice(0,8)+" / "+new Date().toDateString();
    const{data,error}=await sardor.from('messages').insert([{'user':user.value.trim(),'msg':txt.value.trim(),time_insert:vaqt}]).select()
    txt.value="";
    

}
async function loadData() {

    const { data, error } = await sardor.from('messages').select('*');
    if (error) {
        divMsg.innerHTML = error;
    }
    else {
        divMsg.innerHTML="";
        for (let i = 0; i < data.length; i++) {
            console.log(data[i].user)
            var userbazaa = data[i].user;
            var txtbaza = data[i].msg;

            if (ism == userbazaa) {
                stat = "me"
            }
            else {
                stat = "other"
            }

            divMsg.innerHTML += `<div class='${stat}'>
            <h3>${userbazaa}</h3>
            <p>${txtbaza}</p>
        </div>`;
            divMsg.scrollTop = divMsg.scrollHeight;
        }
    }


}
async function kirish() {
    ism = user.value.trim();
    parol=pass.value.trim();
    const {data:odam,error:nito}=await sardor.from('users')
                                            .select('*')
                                            .eq('name',ism)
                                            .eq('pass',parol)
    
    if (odam.length==1) {
        loadData();

       sardor
  .channel('realtime:messages')
  .on(
    'postgres_changes',
    { event: 'INSERT', schema: 'public', table: 'messages' },
    (payload) => {
      const data = payload.new;
        let stat = (ism === data.user) ? "me" : "other";
        divMsg.innerHTML += `
          <div class='${stat}'>
            <h3>${data.user}</h3>
            <p>${data.msg}</p>
            <small>${data.time_insert}</small>
          </div>
        `;

        divMsg.scrollTop = divMsg.scrollHeight;
    }
  )
  .subscribe()

        document.getElementById('divsignin').style.display = "none";
    }
    else{
        alert('bunaqa anaqa mana topilmadi')
    }
}

