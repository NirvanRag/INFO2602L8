const server = "https://9d12af7b-a3db-40f8-874b-72cc4ceba9dc-00-1mhomfu4s2k6l.riker.replit.dev";

function toast(message){
  M.toast({html: message});
}

async function sendRequest(url, method, data){
  try{
    let token = window.localStorage.getItem('access_token');

    let options = {
      method: method,
      headers: { 
        'Content-Type' : 'application/json',
        'Authorization' : `Bearer ${token}`
      }
    };

    if(data)
      options.body = JSON.stringify(data);

    let response = await fetch(url, options);
    let result = await response.json();
    return result;

  }catch(error){
    return {error: error};
  }
}