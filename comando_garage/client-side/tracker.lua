local vehiclesInfo = {} -- Armazena informações dos veículos, incluindo coordenadas
local blips = {} -- Armazena os blips associados aos veículos

-- Evento para tentar inserir um rastreador em um veículo
RegisterNetEvent('garage:tryInsertTracker', function(veh, info)
    while not DoesEntityExist(veh) do
        Wait(200)
    end

    if info and info.tracker then
        SetTracker(veh)
    end
end)

-- Função para inserir informações do rastreador no cliente
function clientFunctions.insertTracker(vehNetId)
    local vehEntity = NetworkGetEntityFromNetworkId(vehNetId)

    if vehEntity and DoesEntityExist(vehEntity) then
        vehiclesInfo[vehEntity] = {
            netId = vehNetId,
            model = GetEntityModel(vehEntity),
            coords = GetEntityCoords(vehEntity)
        }
    end
end

function clientFunctions.changeHood(vehNetId, state)
    local vehEntity = NetworkGetEntityFromNetworkId(vehNetId)

    if vehEntity and DoesEntityExist(vehEntity) then
        ExecuteCommand('capo')
        FreezeEntityPosition(vehEntity, state)
        FreezeEntityPosition(PlayerPedId(), state)
    end
end

function clientFunctions.removeTracker(vehEntity,vehServer)
    if vehServer then 
        vehEntity = NetworkGetEntityFromNetworkId(vehEntity)
    end

    if blips[vehEntity] then
        RemoveBlip(blips[vehEntity])
        blips[vehEntity] = nil
    end
    vehiclesInfo[vehEntity] = nil
end

Citizen.CreateThread(function()
    while true do
        for vehEntity, info in pairs(vehiclesInfo) do
            if DoesEntityExist(vehEntity) then
                local coords = GetEntityCoords(vehEntity)
                if blips[vehEntity] then
                    SetBlipCoords(blips[vehEntity], coords.x, coords.y, coords.z)
                else
                    SetTracker(vehEntity)
                end
            else
                local response = serverFunctions.vehicleCoords(info.model)
                if not response then
                    clientFunctions.removeTracker(vehEntity)
                elseif blips[vehEntity] then
                    SetBlipCoords(blips[vehEntity], response.x, response.y, response.z)
                end
            end
        end
        
        Citizen.Wait(500)
    end
end)

-- Função para configurar o rastreador de um veículo
function SetTracker(veh)
    local coords = GetEntityCoords(veh)
    local blip = AddBlipForCoord(coords.x, coords.y, coords.z)

    SetBlipSprite(blip, 225)
    SetBlipColour(blip, 64)
    SetBlipScale(blip, 0.8)
    BeginTextCommandSetBlipName("STRING")
    AddTextComponentSubstringPlayerName("Rastreador")
    EndTextCommandSetBlipName(blip)

    blips[veh] = blip
    serverFunctions.insertTracker(GetEntityModel(veh), blip)
end


