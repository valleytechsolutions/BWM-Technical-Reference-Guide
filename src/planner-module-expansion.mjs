// Only the specified header face and address settings are covered. Multi-chip
// breakouts reserve every exposed address, even when polling one IC at a time.
function edge(id, name, record, addresses, power, view, labels, spare, sources, type = 'Sensor') {
  const address = addresses[0];
  const list = addresses.length > 1 ? 'Reserve all I²C addresses ' + addresses.join(', ') : 'I²C address ' + address;
  return {
    id, name, record, type, bus: 'I²C', address, ...(addresses.length > 1 ? { addresses } : {}),
    contacts: { gnd: 'GND', power, sda: 'SDA', scl: 'SCL' }, connector: 'Edge header',
    note: view + ' · ' + labels + '. Wire only the four listed connections.',
    setup: list + ' (7-bit). Use 3.3 V for power and logic. Check both pull-ups to 3.3 V. Both lines idle high.',
    spare, sources
  };
}

export const moduleExpansion = [
  edge('adafruit-ina260', 'Adafruit INA260 · 4226', 'maker-adafruit-d2748c21e7ce', ['0x40'], 'Vcc',
    'Left edge, top to bottom with Vin+ at the upper right', 'Vcc GND SCL SDA Alert VBus Vin+ Vin−',
    'Logic check only. Use Vcc with the A0 and A1 links open. Leave the bus monitor and both current terminals disconnected.', [
      ['Adafruit · module guide', 'https://learn.adafruit.com/adafruit-ina260-current-voltage-power-sensor-breakout/pinouts']
    ]),
  edge('pololu-minimu-9', 'Pololu MinIMU-9 v5 · 2738', 'maker-pololu-eec8e3eed80f', ['0x6B', '0x1E'], 'VIN',
    'Component face, left edge from the top', 'SCL SDA GND VIN VDD',
    'The LSM6DS33 uses 0x6B and LIS3MDL uses 0x1E. Leave the inner SA0 pad and VDD output open. Pull-ups track VIN.', [
      ['Pololu · module guide', 'https://www.pololu.com/product/2738']
    ]),
  edge('adafruit-stcc4', 'Adafruit STCC4 + SHT41', 'maker-adafruit-stcc4', ['0x64'], 'VIN',
    'Name upright, lower edge left to right', 'VIN 3Vo GND SCL SDA ADDR',
    'Leave 3Vo and ADDR open. The SHT41 sits on a private bus behind the STCC4. Read both through the STCC4.', [
      ['Adafruit · pull-up schematic', 'https://github.com/adafruit/Adafruit-STCC4-and-SHT41-CO2-Temperature-and-Humidity-Sensor-PCB'],
      ['Adafruit · module guide', 'https://learn.adafruit.com/adafruit-stcc4-and-sht41-co2-temperature-humidity-sensor?view=all']
    ]),
  edge('adafruit-rv-8803', 'Adafruit RV-8803 · 6538', 'maker-adafruit-adafruit-rv-8803-high-accuracy-real-time-clock-breakout', ['0x32'], 'VIN',
    'Component face, lower edge left to right', 'VIN GND SCL SDA CLOE INT EVI SQW',
    'Match the PID 6538 QT breakout. Leave event and clock contacts open. Set the RTC after applying power.', [
      ['Adafruit · module guide', 'https://cdn-learn.adafruit.com/downloads/pdf/adafruit-rv-8803-high-accuracy-real-time-clock.pdf'],
      ['Adafruit · product', 'https://www.adafruit.com/product/6538']
    ], 'Clock'),
  edge('dfrobot-sen0693', 'DFRobot BMI323 · SEN0693', 'dfrobot-sen0693', ['0x69'], '3V3',
    'Back label facing you, mounting holes above. Read left to right', '3V3 GND SCL SDA INT2 INT1',
    'Use V1.0 with the address pad open. Poll for motion and leave INT1 and INT2 open.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0693/'],
      ['DFRobot · SEN0693 header', 'https://dfimg.dfrobot.com/8116b3fb111c496b92a0efac795320fc/wikien/741726f5085b2013eab20634c1490fba_0x0.png.webp'],
      ['DFRobot · board schematic', 'https://dfimg.dfrobot.com/wiki/23754/SEN0693_bmi323-6-dof-imu-sensor_schematics_V1.0.pdf']
    ]),
  edge('dfrobot-sen0695', 'DFRobot 9-DoF IMU · SEN0695', 'dfrobot-sen0695', ['0x69', '0x15'], '3V3',
    'Back label facing you, mounting holes above. Read left to right', '3V3 GND SCL SDA INT3 INT2 INT1',
    'V1.0 with factory links. The BMI323 uses 0x69 and BMM350 uses 0x15. Leave all interrupts open.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0695/'],
      ['DFRobot · SEN0695 header', 'https://dfimg.dfrobot.com/8116b3fb111c496b92a0efac795320fc/wikien/8354248227b884cbb5baf199f975edf6_0x0.png.webp'],
      ['DFRobot · board schematic', 'https://dfimg.dfrobot.com/wiki/23756/SEN0695_bmi323-bmm350-9-dof-imu-sensor_schematics_V1.0.pdf']
    ]),
  edge('dfrobot-sen0697', 'DFRobot 10-DoF IMU · SEN0697', 'dfrobot-sen0697', ['0x69', '0x15', '0x47'], '3V3',
    'Back label facing you, mounting holes above. Read left to right', '3V3 GND SCL SDA INT4 INT3 INT2 INT1',
    'V1.0 with factory links. BMI323 uses 0x69, BMM350 uses 0x15 and BMP581 uses 0x47. Leave interrupts open.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0697/'],
      ['DFRobot · SEN0697 header', 'https://dfimg.dfrobot.com/8116b3fb111c496b92a0efac795320fc/wikien/31d57498ddf1a089209cb687c51b5d39_0x0.png.webp']
    ]),
  edge('dfrobot-sen0629', 'DFRobot BME688 · SEN0629', 'dfrobot-sen0629', ['0x76'], 'VCC',
    'Sensor face, upper edge left to right', 'VCC GND SCL SDA',
    'Only V1.0 with R3 pulling SDO low, as in the schematic. Set 0x76 explicitly instead of the library example’s 0x77. Leave the SPI row open and heater off.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0629/'],
      ['DFRobot · SEN0629 header', 'https://dfimg.dfrobot.com/62b2fb5caa613609f271523c/wiki/7fe17d852401c3e021417ebebf518b1b_0x0.png.webp'],
      ['DFRobot · board schematic', 'https://dfimg.dfrobot.com/wiki/20493/SEN0629_bme688-ai-environmental-sensor_schematics_V1.0.pdf']
    ]),
  edge('dfrobot-sen0527', 'DFRobot AHT20 · SEN0527', 'dfrobot-sen0527', ['0x38'], 'VCC',
    'Sensor above the pads, square pad first on the left', 'VCC GND SCL SDA',
    'Match the four solder holes on the V1.0 Fermion board. Keep the sensor opening clear.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0527/'],
      ['DFRobot · SEN0527 header', 'https://dfimg.dfrobot.com/nobody/wiki/b9285ae0ca3393d36d6d9320cfc597ff_0x0.png.webp']
    ]),
  edge('dfrobot-sen0516', 'DFRobot ICP-10111 · SEN0516', 'dfrobot-sen0516', ['0x63'], 'VCC',
    'Mounting holes above the sensor, lower edge left to right', 'VCC GND SCL SDA',
    'Use the pressure breakout with the four exposed holes. Leave the pressure port unobstructed.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0516/'],
      ['DFRobot · SEN0516 header', 'https://dfimg.dfrobot.com/nobody/wiki/790f5808dda142e3a30697e16bf0ffd9_0x0.png.webp'],
      ['Address reference', 'https://github.com/DFRobot/DFRobot_ICP10111']
    ]),
  edge('dfrobot-sen0515', 'DFRobot ENS160 · SEN0515', 'dfrobot-sen0515', ['0x53'], '3V3',
    'Sensor face, lower four holes left to right', '3V3 GND SCL SDA',
    'Use the V1.0.0 board with factory address links. Leave the seven-pad SPI row unwired. The module draws 29 mA in operation.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0515/'],
      ['DFRobot · SEN0515 header', 'https://dfimg.dfrobot.com/nobody/wiki/4c2e4277edadd04b0d01686d89e244fa_0x0.png.webp'],
      ['DFRobot · board schematic', 'https://dfimg.dfrobot.com/wiki/20573/SEN0515_ens160-smart-air-quality-sensor_schematics_1.pdf']
    ]),
  edge('dfrobot-sen0344', 'DFRobot MAX30102 · SEN0344', 'dfrobot-sen0344', ['0x57'], '3V3',
    'V2.0 only, sensor face with two holes above. Left edge from the top', '3V3 GND SCL SDA RST NC',
    'Use I²C mode. Skip RST and NC. Leave the opposite UART header empty. Limit LED current to the available supply budget.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0344/'],
      ['DFRobot · SEN0344 header', 'https://dfimg.dfrobot.com/nobody/wiki/7cf018f2483b44524299a436674798d5_0x0.png.webp'],
      ['DFRobot · board schematic', 'https://dfimg.dfrobot.com/wiki/20168/SEN0344_fermion-max30102-heart-rate-and-oximeter-sensor_schematics_%20V2.0.pdf']
    ]),
  edge('dfrobot-sen0365', 'DFRobot AS7341 · SEN0365', 'dfrobot-sen0365', ['0x39'], 'VCC',
    'Sensor face, bottom edge left to right', 'VCC GND SCL SDA INT GPIO',
    'V1.0. Poll over I²C. Leave INT and GPIO open. Keep both illumination LEDs off.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0365/'],
      ['DFRobot · SEN0365 header', 'https://dfimg.dfrobot.com/nobody/wiki/0ba13daabb4174e150c5ac0236f71d3c_0x0.png.webp']
    ]),
  edge('dfrobot-sen0371', 'DFRobot BMP388 · SEN0371', 'dfrobot-sen0371', ['0x76'], 'VCC',
    'Component face, upper four holes left to right', 'VCC GND SCL SDA',
    'Use the I²C header only. Leave all seven pins on the SPI edge open, including its separate 3V3 pad.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0371/'],
      ['DFRobot · SEN0371 header', 'https://dfimg.dfrobot.com/nobody/wiki/e8263375554ce891479afea136aad1b3_0x0.jpg.webp'],
      ['DFRobot · board schematic', 'https://dfimg.dfrobot.com/wiki/18618/SEN0371_bmp388-pressure-and-temperature-sensor_schematics_1.0.pdf']
    ]),
  edge('dfrobot-sen0372', 'DFRobot BMP280 · SEN0372', 'dfrobot-sen0372', ['0x76'], 'VCC',
    'Component face, mounting holes at left. Right edge from the top', 'VCC GND SCL SDA',
    'Use only the low address setting. With ADDR open, R2 pulls SDO low for 0x76. Confirm the board strap before use.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0372/'],
      ['DFRobot · SEN0372 header', 'https://dfimg.dfrobot.com/nobody/wiki/6bd1eb42a4dc950f676c37c52fd27ff4_0x0.jpg.webp'],
      ['DFRobot · board schematic', 'https://dfimg.dfrobot.com/wiki/18558/SEN0372_bmp280-barometric-pressure-sensor_schematics_1.0.pdf'],
      ['Address reference', 'https://dfimg.dfrobot.com/wiki/18558/SEN0372_bmp280-barometric-pressure-sensor_datasheet_1.0.pdf']
    ]),
  edge('dfrobot-sen0373', 'DFRobot BMX160 · SEN0373', 'dfrobot-sen0373', ['0x68'], 'VCC',
    'Sensor face with X arrow pointing right. Upper edge left to right', 'VCC GND SCL SDA CSB INT1 INT2',
    'Use the low address setting with ADDR open. R1 pulls SDO low. Leave CSB high via R2 and keep both interrupts open.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0373/'],
      ['DFRobot · SEN0373 header', 'https://dfimg.dfrobot.com/nobody/wiki/ca72f3947c3bf04f4bb3061e4a66a35b_0x0.jpg.webp'],
      ['DFRobot · board schematic', 'https://dfimg.dfrobot.com/wiki/19269/SEN0373_bmx160_schematics_1.0.pdf'],
      ['Address reference', 'https://github.com/DFRobot/DFRobot_BMX160']
    ]),
  edge('dfrobot-sen0375', 'DFRobot BME680 · SEN0375', 'dfrobot-sen0375', ['0x76'], 'VCC',
    'Sensor face, upper four holes left to right', 'VCC GND SCL SDA',
    'Use the four I²C pads only. Leave the lower SPI edge open, including 3V3. Keep gas heating disabled.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0375/'],
      ['DFRobot · SEN0375 header', 'https://dfimg.dfrobot.com/nobody/wiki/ae1b7b73c26a1b857f35e8445df26d57_0x0.png.webp'],
      ['DFRobot · board schematic', 'https://dfimg.dfrobot.com/wiki/19412/SEN0375_bme680-4-in-1-environmental-sensor_schematics_V1.0.pdf']
    ]),
  edge('dfrobot-sen0378', 'DFRobot VL53L3CX · SEN0378', 'dfrobot-sen0378', ['0x29'], 'VCC',
    'Back face with mounting holes below. Upper edge left to right', 'VCC GND SCL SDA XSHUT GPIO1',
    'Match the V1.0 Fermion layout. Leave XSHUT at its onboard high bias and poll without GPIO1.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0378/'],
      ['DFRobot · SEN0378 header', 'https://dfimg.dfrobot.com/nobody/wiki/9ceb52c42da7778875ef5b37388fb88d_0x0.png.webp'],
      ['DFRobot · board schematic', 'https://dfimg.dfrobot.com/wiki/20571/SEN0378_tof-distance-ranging-sensor_schematics_1.0.pdf']
    ]),
  edge('dfrobot-sen0403', 'DFRobot TCS3430 · SEN0403', 'dfrobot-sen0403', ['0x39'], 'VCC',
    'Back face with mounting holes below. Upper edge left to right', 'VCC GND SCL SDA LED INT',
    'Use the V1.0 board in ambient light. Leave the LED and interrupt pads disconnected.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0403/'],
      ['DFRobot · SEN0403 header', 'https://dfimg.dfrobot.com/nobody/wiki/7933201a9d4ffbf7a0d2d06de41cef47_0x0.png.webp']
    ]),
  edge('dfrobot-sen0414', 'DFRobot SHTC3 · SEN0414', 'dfrobot-sen0414', ['0x70'], 'VCC',
    'Exposed sensor face, lower edge left to right', 'VCC GND SCL SDA',
    'Use the V1.0 board with the SHTC3 label. Leave the sensing window exposed.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0414/'],
      ['DFRobot · SEN0414 header', 'https://dfimg.dfrobot.com/nobody/wiki/e44677ea80dc79a86a35b84c58fdccbd_0x0.png.webp'],
      ['Address reference', 'https://sensirion.com/media/documents/643F9C8E/63A5A436/Datasheet_SHTC3.pdf#page=6']
    ]),
  edge('dfrobot-sen0427', 'DFRobot VL6180X · SEN0427', 'dfrobot-sen0427', ['0x29'], 'VCC',
    'Sensor face, lower edge left to right', 'VCC GND SCL SDA INT CE',
    'Use the V1.0 Fermion board. Leave CE at its default high state. Poll over I²C without INT.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0427/'],
      ['DFRobot · SEN0427 header', 'https://dfimg.dfrobot.com/nobody/wiki/83e937525c18115714430c8d4ed3d3a5_0x0.png.webp'],
      ['DFRobot · board schematic', 'https://dfimg.dfrobot.com/wiki/21146/SEN0427_vl6180x_schematics_1.0.pdf']
    ]),
  edge('dfrobot-sen0428', 'DFRobot SHT40 · SEN0428', 'dfrobot-sen0428', ['0x44'], 'VCC',
    'Exposed sensor face, lower edge left to right', 'VCC GND SCL SDA',
    'SHT40-AD1B only. The BD1B variant uses 0x45. Confirm the variant and leave the heater off.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0428/'],
      ['DFRobot · SEN0428 header', 'https://dfimg.dfrobot.com/nobody/wiki/0a41f37da8e2c4746b9d3b672bbe3165_0x0.png.webp'],
      ['Address reference', 'https://wiki.dfrobot.com/sen0428/docs/19744']
    ]),
  edge('dfrobot-sen0435', 'DFRobot MCP9808 · SEN0435', 'dfrobot-sen0435', ['0x1F'], 'VCC',
    'Face with the empty white outline above the pads. Read left to right', 'VCC GND SCL SDA ALT A0 A1 A2',
    'Leave A0, A1 and A2 high via the onboard resistors. This selects address 0x1F. Poll without ALT.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0435/'],
      ['DFRobot · SEN0435 header', 'https://dfimg.dfrobot.com/nobody/wiki/93a8355e8cd7b379673434e95c298e57_0x0.png.webp'],
      ['DFRobot · board schematic', 'https://dfimg.dfrobot.com/wiki/21795/SEN0435_mcp9808-temperature-sensor_schematics_1.0.pdf'],
      ['Address reference', 'https://wiki.dfrobot.com/sen0435/docs/21875']
    ]),
  edge('dfrobot-sen0330', 'DFRobot SHT30 · SEN0330', 'dfrobot-sen0330', ['0x45'], 'VCC',
    'Sensor face, bottom edge left to right', 'VCC GND SCL SDA INT RST',
    'Use V1.0 with the back ADDR link open for 0x45. A bridged link selects 0x44. Poll with INT and RST unwired. Keep the heater off.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0330/'],
      ['DFRobot · SEN0330 header', 'https://dfimg.dfrobot.com/nobody/wiki/7cd185cc8fdcda17835ec128b2ba8421_0x0.jpg.webp'],
      ['Address reference', 'https://raw.githubusercontent.com/DFRobot/DFRobot_SHT3x/master/DFRobot_SHT3x.h']
    ]),
  edge('dfrobot-sen0331', 'DFRobot SHT31 · SEN0331', 'dfrobot-sen0331', ['0x45'], 'VCC',
    'Sensor face, bottom edge left to right', 'VCC GND SCL SDA INT RST',
    'Use V1.0 with the back ADDR link open for 0x45. A bridged link selects 0x44. Poll with INT and RST unwired. Keep the heater off.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0331/'],
      ['DFRobot · SEN0331 header', 'https://dfimg.dfrobot.com/nobody/wiki/12744c1fd22487523bad257f94660938_0x0.jpg.webp'],
      ['DFRobot · board schematic', 'https://dfimg.dfrobot.com/wiki/21163/SEN0331_sht31-digital-temperature-humidity-sensor_schematics_V1.0.pdf'],
      ['Address reference', 'https://raw.githubusercontent.com/DFRobot/DFRobot_SHT3x/master/DFRobot_SHT3x.h']
    ]),
  edge('dfrobot-sen0332', 'DFRobot SHT31-F · SEN0332', 'dfrobot-sen0332', ['0x45'], 'VCC',
    'Sensor face, bottom edge left to right', 'VCC GND SCL SDA INT RST',
    'Use V1.0 with the back ADDR link open for 0x45. A bridged link selects 0x44. Poll with INT and RST unwired. Keep the heater off.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0332/'],
      ['DFRobot · SEN0332 header', 'https://dfimg.dfrobot.com/nobody/wiki/9d96d00bff94b5d558a615f6d9d90d2f_0x0.jpg.webp'],
      ['DFRobot · board schematic', 'https://dfimg.dfrobot.com/wiki/21781/SEN0332_sht31-f-temp-humi-sensor_schematics_1.0.pdf'],
      ['Address reference', 'https://raw.githubusercontent.com/DFRobot/DFRobot_SHT3x/master/DFRobot_SHT3x.h']
    ]),
  edge('dfrobot-sen0333', 'DFRobot SHT35 · SEN0333', 'dfrobot-sen0333', ['0x45'], 'VCC',
    'Sensor face, bottom edge left to right', 'VCC GND SCL SDA INT RST',
    'Use V1.0 with the back ADDR link open for 0x45. A bridged link selects 0x44. Poll with INT and RST unwired. Keep the heater off.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/sen0333/'],
      ['DFRobot · SEN0333 header', 'https://dfimg.dfrobot.com/nobody/wiki/0338075c5e1214e479a6b9f3e0906e7f_0x0.jpg.webp'],
      ['DFRobot · board schematic', 'https://dfimg.dfrobot.com/wiki/21164/SEN0333_sht35-temp-humi-sensor_schematics_1.0.pdf'],
      ['Address reference', 'https://raw.githubusercontent.com/DFRobot/DFRobot_SHT3x/master/DFRobot_SHT3x.h']
    ]),
  edge('dfrobot-dfr0998', 'DFRobot SD3031 · DFR0998', 'dfrobot-dfr0998', ['0x32'], 'VCC',
    'Chip facing you, battery holder behind. Right edge from the top', 'VCC GND SCL SDA INT NC 32K',
    'Use V1.0 with the seven edge holes. Leave INT, NC and 32K open. Set the RTC after power-up.', [
      ['DFRobot · module guide', 'https://wiki.dfrobot.com/dfr0998'],
      ['DFRobot · DFR0998 header', 'https://dfimg.dfrobot.com/nobody/wiki/fdf611a040048132f5d79c56b56a8d59_0x0.png.webp'],
      ['DFRobot · board schematic', 'https://dfimg.dfrobot.com/wiki/20548/DFR0998_sd3031-rtc-module_schematics_V1.0.pdf'],
      ['Address reference', 'https://raw.githubusercontent.com/DFRobot/DFRobot_SD3031/master/DFRobot_SD3031.h']
    ], 'Clock'),
  edge('adafruit-emc2101', 'Adafruit EMC2101 · 4808', 'adafruit-emc2101-4808', ['0x4C'], 'VIN',
    'Name upright, lower edge left to right', 'VIN 3Vo GND SCL SDA ALERT',
    'Logic check only on PID 4808. Leave 3Vo and ALERT open. Do not connect a fan or any upper-row loads.', [
      ['Adafruit · module guide', 'https://learn.adafruit.com/emc2101-fan-controller-and-temperature-sensor?view=all']
    ]),
  edge('pololu-vl6180x', 'Pololu VL6180X · 2489', 'pololu-2489-vl6180x', ['0x29'], 'VIN',
    'Sensor face with two holes on the right. Left edge from the top', 'VDD VIN GND SDA SCL GPIO0/CE GPIO1',
    'Skip VDD. Use VIN for the onboard regulator. GPIO0/CE and GPIO1 use the sensor rail. Leave both unconnected.', [
      ['Pololu · module guide', 'https://www.pololu.com/product/2489/'],
      ['Address reference', 'https://raw.githubusercontent.com/pololu/vl6180x-arduino/master/VL6180X.cpp']
    ]),
  edge('pololu-vl53l0x', 'Pololu VL53L0X · 2490', 'pololu-2490-vl53l0x', ['0x29'], 'VIN',
    'Sensor face with two holes on the right. Left edge from the top', 'VDD VIN GND SDA SCL XSHUT GPIO1',
    'Skip VDD. Use VIN for the onboard regulator. Leave XSHUT and GPIO1 open. Both are sensor-level signals.', [
      ['Pololu · module guide', 'https://www.pololu.com/product/2490/'],
      ['Address reference', 'https://raw.githubusercontent.com/pololu/vl53l0x-arduino/master/VL53L0X.cpp']
    ])
];
