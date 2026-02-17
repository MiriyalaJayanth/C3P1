const EventEmitter =require('events');
const customEmitter=new EventEmitter();

customEmitter.on('userLogin',async (username)=>{
    console.log(`User "${username}" is logging in....`);
    await simulateAsyncProcess('Checking user credentials...');
    console.log(`User "${username}" successfully logged in!`);
});

customEmitter.on('sensorReading',async (sensorType,value)=>
{
    console.log(`Recieved a reading from  ${sensorType} : ${value}`);
    await simulateAsyncProcess(`Process ${sensorType} data..`);
    if(sensorType=='temperature'&&value>30){
        console.log(`Warning: Temeperature is too high`);
    }
    else{
        console.log(`Sensor data processed successfully`);
    }
});

async function simulateAsyncProcess(message){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log(message);
            resolve();
        },2000);
    });
}

setTimeout(()=>{
    customEmitter.emit('userLogin','John_Doe');
},1000);
setTimeout(()=>{
    customEmitter.emit('sensorReading','temeperature',35);
},3000);
setTimeout(()=>{
    customEmitter.emit('sensorReading','humidity',50);
},5000);
