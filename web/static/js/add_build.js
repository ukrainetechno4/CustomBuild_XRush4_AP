let boards904 = {
  boards: [
    "XRush4F4V3",
  ],
  default_board: "XRush4F4V3",
  features: [
    {
      name: "AHRS",
      options: [
        {
          default: 0,
          define: "HAL_BARO_WIND_COMP_ENABLED",
          dependency: null,
          description: "Enable Baro wind compensation",
          label: "BARO_WIND_COMP",
        },
        {
          default: 0,
          define: "HAL_NAVEKF2_AVAILABLE",
          dependency: null,
          description: "Enable EKF2",
          label: "EKF2",
        },
        {
          default: 1,
          define: "HAL_NAVEKF3_AVAILABLE",
          dependency: null,
          description: "Enable EKF3",
          label: "EKF3",
        },
        {
          default: 0,
          define: "HAL_EXTERNAL_AHRS_ENABLED",
          dependency: null,
          description: "Enable External AHRS",
          label: "AHRS_EXT",
        },
        {
          default: 0,
          define: "EK3_FEATURE_EXTERNAL_NAV",
          dependency: "EKF3",
          description: "Enable External navigation for EKF3",
          label: "EKF3_EXTNAV",
        },
        {
          default: 0,
          define: "AP_EXTERNAL_AHRS_INERTIALLABS_ENABLED",
          dependency: "AHRS_EXT",
          description: "Enable InertialLabs external AHRS",
          label: "InertialLabs",
        },
        {
          default: 0,
          define: "AP_EXTERNAL_AHRS_MICROSTRAIN5_ENABLED",
          dependency: "AHRS_EXT",
          description: "Enable MICROSTRAIN 5-series external AHRS",
          label: "MicroStrain5",
        },
        {
          default: 0,
          define: "AP_EXTERNAL_AHRS_MICROSTRAIN7_ENABLED",
          dependency: "AHRS_EXT",
          description: "Enable MICROSTRAIN 7-series external AHRS",
          label: "MicroStrain7",
        },
        {
          default: 0,
          define: "EK3_FEATURE_OPTFLOW_FUSION",
          dependency: "EKF3,OPTICALFLOW",
          description: "Enable OpticalFlow fusion for EKF3",
          label: "EKF3_OPTFLOW",
        },
        {
          default: 0,
          define: "AP_EXTERNAL_AHRS_VECTORNAV_ENABLED",
          dependency: "AHRS_EXT",
          description: "Enable VectorNav external AHRS",
          label: "AHRS_EXT_VECTORNAV",
        },
        {
          default: 0,
          define: "HAL_VISUALODOM_ENABLED",
          dependency: null,
          description: "Enable Visual Odometry",
          label: "VISUALODOM",
        },
        {
          default: 0,
          define: "EK3_FEATURE_DRAG_FUSION",
          dependency: "EKF3",
          description: "Enable Wind estimation for EKF3",
          label: "EKF3_WINDEST",
        },
      ],
    },
    {
      name: "AP_Periph",
      options: [
        {
          default: 0,
          define: "HAL_PERIPH_SUPPORT_LONG_CAN_PRINTF",
          dependency: null,
          description: "Enable extended length text strings",
          label: "LONG_TEXT",
        },
      ],
    },
    {
      name: "Actuators",
      options: [
        {
          default: 0,
          define: "AP_FETTEC_ONEWIRE_ENABLED",
          dependency: null,
          description: "Enable FETTec OneWire ESCs",
          label: "FETTecOneWire",
        },
        {
          default: 0,
          define: "AP_DRONECAN_HIMARK_SERVO_SUPPORT",
          dependency: "DroneCAN",
          description: "Enable Himark DroneCAN servos",
          label: "HimarkServo",
        },
        {
          default: 0,
          define: "AP_DRONECAN_HOBBYWING_ESC_SUPPORT",
          dependency: "DroneCAN",
          description: "Enable Hobbywing DroneCAN ESCs",
          label: "HobbywingESC",
        },
        {
          default: 0,
          define: "AP_ROBOTISSERVO_ENABLED",
          dependency: null,
          description: "Enable RobotisServo protocol",
          label: "RobotisServo",
        },
        {
          default: 0,
          define: "AP_SBUSOUTPUT_ENABLED",
          dependency: null,
          description: "Enable SBUS output on serial ports",
          label: "SBUS Output",
        },
        {
          default: 0,
          define: "AP_DRONECAN_VOLZ_FEEDBACK_ENABLED",
          dependency: "DroneCAN,Volz",
          description: "Enable Volz DroneCAN Feedback",
          label: "Volz_DroneCAN",
        },
        {
          default: 0,
          define: "AP_VOLZ_ENABLED",
          dependency: null,
          description: "Enable Volz Protocol",
          label: "Volz",
        },
        {
          default: 0,
          define: "AP_KDECAN_ENABLED",
          dependency: null,
          description: "KDE Direct KDECAN ESC",
          label: "KDECAN",
        },
      ],
    },
    {
      name: "Airspeed Drivers",
      options: [
        {
          default: 0,
          define: "AP_AIRSPEED_ANALOG_ENABLED",
          dependency: "AIRSPEED",
          description: "Enable Analog Airspeed",
          label: "Analog",
        },
        {
          default: 0,
          define: "AP_AIRSPEED_ASP5033_ENABLED",
          dependency: "AIRSPEED",
          description: "Enable ASP5033 AIRSPEED",
          label: "ASP5033",
        },
        {
          default: 0,
          define: "AP_AIRSPEED_DLVR_ENABLED",
          dependency: "AIRSPEED",
          description: "Enable DLVR AIRSPEED",
          label: "DLVR",
        },
        {
          default: 0,
          define: "AP_AIRSPEED_DRONECAN_ENABLED",
          dependency: "AIRSPEED,DroneCAN",
          description: "Enable DroneCAN AIRSPEED",
          label: "DRONECAN_ASPD",
        },
        {
          default: 0,
          define: "AP_AIRSPEED_MS4525_ENABLED",
          dependency: "AIRSPEED",
          description: "Enable MS4525 AIRSPEED",
          label: "MS4525",
        },
        {
          default: 0,
          define: "AP_AIRSPEED_MS5525_ENABLED",
          dependency: "AIRSPEED",
          description: "Enable MS5525 AIRSPEED",
          label: "MS5525",
        },
        {
          default: 0,
          define: "AP_AIRSPEED_MSP_ENABLED",
          dependency: "AIRSPEED,MSP,OSD",
          description: "Enable MSP AIRSPEED",
          label: "MSP_AIRSPEED",
        },
        {
          default: 0,
          define: "AP_AIRSPEED_NMEA_ENABLED",
          dependency: "AIRSPEED",
          description: "Enable NMEA AIRSPEED",
          label: "NMEA_AIRSPEED",
        },
        {
          default: 0,
          define: "AP_AIRSPEED_SDP3X_ENABLED",
          dependency: "AIRSPEED",
          description: "Enable SDP3X AIRSPEED",
          label: "SDP3X",
        },
      ],
    },
    {
      name: "Baro",
      options: [
        {
          default: 0,
          define: "AP_TEMPCALIBRATION_ENABLED",
          dependency: null,
          description: "Enable Baro Temperature Calibration",
          label: "BARO_TEMPCAL",
        },
        {
          default: 1,
          define: "AP_BARO_BMP085_ENABLED",
          dependency: null,
          description: "Enable BMP085 Barometric Sensor",
          label: "BMP085",
        },
        {
          default: 1,
          define: "AP_BARO_BMP280_ENABLED",
          dependency: null,
          description: "Enable BMP280 Barometric Sensor",
          label: "BMP280",
        },
        {
          default: 1,
          define: "AP_BARO_BMP388_ENABLED",
          dependency: null,
          description: "Enable BMP388 Barometric Sensor",
          label: "BMP388",
        },
        {
          default: 1,
          define: "AP_BARO_BMP581_ENABLED",
          dependency: null,
          description: "Enable BMP581 Barometric Sensor",
          label: "BMP581",
        },
        {
          default: 1,
          define: "AP_BARO_DPS280_ENABLED",
          dependency: null,
          description: "Enable DPS280/DPS310 Barometric Sensor",
          label: "DPS280",
        },
        {
          default: 0,
          define: "AP_BARO_DRONECAN_ENABLED",
          dependency: "DroneCAN",
          description: "Enable DroneCAN Barometric Sensor",
          label: "DRONECAN_BARO",
        },
        {
          default: 0,
          define: "AP_BARO_EXTERNALAHRS_ENABLED",
          dependency: "AHRS_EXT",
          description: "Enable EXTERNALAHRS Barometric Sensor",
          label: "EXTERNALAHRS",
        },
        {
          default: 1,
          define: "AP_BARO_FBM320_ENABLED",
          dependency: null,
          description: "Enable FBM320 Barometric Sensor",
          label: "FBM320",
        },
        {
          default: 1,
          define: "AP_BARO_KELLERLD_ENABLED",
          dependency: null,
          description: "Enable KELLERLD Barometric Sensor",
          label: "KELLERLD",
        },
        {
          default: 1,
          define: "AP_BARO_LPS2XH_ENABLED",
          dependency: null,
          description: "Enable LPS2XH Barometric Sensor",
          label: "LPS2XH",
        },
        {
          default: 1,
          define: "AP_BARO_MS56XX_ENABLED",
          dependency: null,
          description: "Enable MS56XX Barometric Sensor",
          label: "MS56XX",
        },
        {
          default: 0,
          define: "AP_BARO_MSP_ENABLED",
          dependency: "MSP",
          description: "Enable MSP Barometric Sensor",
          label: "MSP_BARO",
        },
        {
          default: 0,
          define: "AP_BARO_PROBE_EXTERNAL_I2C_BUSES",
          dependency: null,
          description: "Enable Probing of External i2c buses",
          label: "BARO_PROBEXT",
        },
        {
          default: 1,
          define: "AP_BARO_SPL06_ENABLED",
          dependency: null,
          description: "Enable SPL06 Barometric Sensor",
          label: "SPL06",
        },
      ],
    },
    {
      name: "Battery",
      options: [
        {
          default: 0,
          define: "AP_BATTERY_ESC_TELEM_OUTBOUND_ENABLED",
          dependency: null,
          description:
            "Enable Ability to put battery monitor data into ESC telem stream",
          label: "BATTERY_ESC_TELEM_OUT",
        },
        {
          default: 0,
          define: "AP_BATTERY_FUELLEVEL_ANALOG_ENABLED",
          dependency: null,
          description: "Enable Analog Fuel level battry monitor",
          label: "BATTERY_FUELLEVEL_ANALOG",
        },
        {
          default: 0,
          define: "AP_BATTERY_WATT_MAX_ENABLED",
          dependency: null,
          description: "Enable BATT_WATT_MAX parameter",
          label: "BATTERY_WATT_MAX",
        },
        {
          default: 0,
          define: "AP_BATTERY_FUELFLOW_ENABLED",
          dependency: null,
          description: "Enable Fuel flow battery monitor",
          label: "BATTERY_FUELFLOW",
        },
        {
          default: 0,
          define: "AP_BATTERY_INA2XX_ENABLED",
          dependency: null,
          description: "Enable INA2XX battery monitor",
          label: "BATTERY_INA2XX",
        },
        {
          default: 0,
          define: "AP_BATTERY_FUELLEVEL_PWM_ENABLED",
          dependency: null,
          description: "Enable PWM Fuel level battery monitor",
          label: "BATTERY_FUELLEVEL_PWM",
        },
        {
          default: 0,
          define: "AP_BATTERY_SMBUS_ENABLED",
          dependency: null,
          description: "Enable SMBUS battery monitor",
          label: "BATTERY_SMBUS",
        },
        {
          default: 0,
          define: "AP_BATTERY_SYNTHETIC_CURRENT_ENABLED",
          dependency: null,
          description: "Enable Synthetic Current monitor",
          label: "BATTERY_SYNTHETIC_CURRENT",
        },
        {
          default: 0,
          define: "AP_BATTERY_SUM_ENABLED",
          dependency: null,
          description: "Enable Synthetic sum-of-other-batteries backend",
          label: "BATTERY_SUM",
        },
      ],
    },
    {
      name: "CAN",
      options: [
        {
          default: 0,
          define: "AP_CAN_LOGGING_ENABLED",
          dependency: null,
          description: "Enable CAN logging support",
          label: "CAN Logging",
        },
        {
          default: 0,
          define: "HAL_ENABLE_DRONECAN_DRIVERS",
          dependency: null,
          description: "Enable DroneCAN support",
          label: "DroneCAN",
        },
      ],
    },
    {
      name: "Camera",
      options: [
        {
          default: 0,
          define: "AP_CAMERA_INFO_FROM_SCRIPT_ENABLED",
          dependency: "Camera,SCRIPTING",
          description: "Enable Camera information messages via Lua script",
          label: "Camera_Info_From_Script",
        },
        {
          default: 0,
          define: "AP_CAMERA_ENABLED",
          dependency: null,
          description: "Enable Camera trigger",
          label: "Camera",
        },
        {
          default: 0,
          define: "AP_CAMERA_MOUNT_ENABLED",
          dependency: "Camera,MOUNT",
          description: "Enable Camera-in-Mount ",
          label: "Camera_Mount",
        },
        {
          default: 0,
          define: "AP_CAMERA_SEND_FOV_STATUS_ENABLED",
          dependency: "Camera,MOUNT",
          description: "Enable GCS camera FOV status",
          label: "Camera_FOV_Status",
        },
        {
          default: 0,
          define: "AP_CAMERA_SEND_THERMAL_RANGE_ENABLED",
          dependency: "Camera,MOUNT",
          description: "Enable GCS camera thermal range",
          label: "Camera_ThermalRange",
        },
        {
          default: 0,
          define: "AP_CAMERA_MAVLINK_ENABLED",
          dependency: "Camera",
          description: "Enable MAVLink camera ",
          label: "Camera_MAVLink",
        },
        {
          default: 0,
          define: "AP_CAMERA_MAVLINKCAMV2_ENABLED",
          dependency: "Camera",
          description: "Enable MAVLink CameraV2",
          label: "Camera_MAVLinkCamV2",
        },
        {
          default: 0,
          define: "AP_CAMERA_RELAY_ENABLED",
          dependency: "Camera,RELAY",
          description: "Enable Relay camera trigger",
          label: "Camera_Relay",
        },
        {
          default: 0,
          define: "HAL_RUNCAM_ENABLED",
          dependency: null,
          description: "Enable RunCam control",
          label: "RUNCAM",
        },
        {
          default: 0,
          define: "AP_CAMERA_SERVO_ENABLED",
          dependency: "Camera",
          description: "Enable Servo camera trigger",
          label: "Camera_Servo",
        },
        {
          default: 0,
          define: "AP_CAMERA_SOLOGIMBAL_ENABLED",
          dependency: "Camera",
          description: "Enable Solo gimbal",
          label: "Camera_Solo",
        },
      ],
    },
    {
      name: "Compass",
      options: [
        {
          default: 1,
          define: "AP_COMPASS_AK09916_ENABLED",
          dependency: null,
          description: "Enable AK09916 compasses",
          label: "AK09916",
        },
        {
          default: 1,
          define: "AP_COMPASS_ICM20948_ENABLED",
          dependency: "AK09916",
          description: "Enable AK09916 on ICM20948 compasses",
          label: "ICM20948",
        },
        {
          default: 1,
          define: "AP_COMPASS_AK8963_ENABLED",
          dependency: null,
          description: "Enable AK8963 compasses",
          label: "AK8963",
        },
        {
          default: 1,
          define: "AP_COMPASS_BMM150_ENABLED",
          dependency: null,
          description: "Enable BMM150 compasses",
          label: "BMM150",
        },
        {
          default: 1,
          define: "AP_COMPASS_BMM350_ENABLED",
          dependency: null,
          description: "Enable BMM350 compasses",
          label: "BMM350",
        },
        {
          default: 0,
          define: "AP_COMPASS_DRONECAN_ENABLED",
          dependency: "DroneCAN",
          description: "Enable DroneCAN compasses",
          label: "DRONECAN_COMPASS",
        },
        {
          default: 0,
          define: "AP_COMPASS_DRONECAN_HIRES_ENABLED",
          dependency: "DroneCAN,DRONECAN_COMPASS",
          description: "Enable DroneCAN HiRes compasses for survey logging",
          label: "DRONECAN_COMPASS_HIRES",
        },
        {
          default: 0,
          define: "AP_COMPASS_EXTERNALAHRS_ENABLED",
          dependency: "AHRS_EXT",
          description: "Enable ExternalAHRS compasses",
          label: "EXTERNALAHRS_COMPASS",
        },
        {
          default: 1,
          define: "AP_COMPASS_CALIBRATION_FIXED_YAW_ENABLED",
          dependency: null,
          description: "Enable Fixed-Yaw Compass Calibration",
          label: "FixedYawCal",
        },
        {
          default: 1,
          define: "AP_COMPASS_HMC5843_ENABLED",
          dependency: null,
          description: "Enable HMC5843 compasses",
          label: "HMC5843",
        },
        {
          default: 0,
          define: "AP_COMPASS_IIS2MDC_ENABLED",
          dependency: null,
          description: "Enable IIS2MDC compasses",
          label: "IIS2MDC",
        },
        {
          default: 1,
          define: "COMPASS_LEARN_ENABLED",
          dependency: "FixedYawCal",
          description: "Enable In-Flight compass learning",
          label: "CompassLearn",
        },
        {
          default: 1,
          define: "AP_COMPASS_IST8308_ENABLED",
          dependency: null,
          description: "Enable IST8308 compasses",
          label: "IST8308",
        },
        {
          default: 1,
          define: "AP_COMPASS_IST8310_ENABLED",
          dependency: null,
          description: "Enable IST8310 compasses",
          label: "IST8310",
        },
        {
          default: 1,
          define: "AP_COMPASS_LIS3MDL_ENABLED",
          dependency: null,
          description: "Enable LIS3MDL compasses",
          label: "LIS3MDL",
        },
        {
          default: 1,
          define: "AP_COMPASS_LSM303D_ENABLED",
          dependency: null,
          description: "Enable LSM303D compasses",
          label: "LSM303D",
        },
        {
          default: 1,
          define: "AP_COMPASS_LSM9DS1_ENABLED",
          dependency: null,
          description: "Enable LSM9DS1 compasses",
          label: "LSM9DS1",
        },
        {
          default: 1,
          define: "AP_COMPASS_MAG3110_ENABLED",
          dependency: null,
          description: "Enable MAG3110 compasses",
          label: "MAG3110",
        },
        {
          default: 1,
          define: "AP_COMPASS_MMC3416_ENABLED",
          dependency: null,
          description: "Enable MMC3416 compasses",
          label: "MMC3416",
        },
        {
          default: 1,
          define: "AP_COMPASS_MMC5XX3_ENABLED",
          dependency: null,
          description: "Enable MMC5XX3 compasses",
          label: "MMC5XX3",
        },
        {
          default: 1,
          define: "AP_COMPASS_QMC5883L_ENABLED",
          dependency: null,
          description: "Enable QMC5883L compasses",
          label: "QMC5883L",
        },
        {
          default: 1,
          define: "AP_COMPASS_QMC5883P_ENABLED",
          dependency: null,
          description: "Enable QMC5883P compasses",
          label: "QMC5883P",
        },
        {
          default: 1,
          define: "AP_COMPASS_RM3100_ENABLED",
          dependency: null,
          description: "Enable RM3100 compasses",
          label: "RM3100",
        },
      ],
    },
    {
      name: "Copter",
      options: [
        {
          default: 0,
          define: "AP_COPTER_ADVANCED_FAILSAFE_ENABLED",
          dependency: "ADVANCED_FAILSAFE",
          description: "Enable Advanced Failsafe",
          label: "COPTER_ADVANCED_FAILSAFE",
        },
        {
          default: 0,
          define: "AC_PAYLOAD_PLACE_ENABLED",
          dependency: "MISSION_NAV_PAYLOAD_PLACE",
          description: "Enable Copter Payload Place",
          label: "AC_PAYLOAD_PLACE_ENABLED",
        },
        {
          default: 0,
          define: "MODE_BRAKE_ENABLED",
          dependency: null,
          description: "Enable Mode Brake",
          label: "MODE_BRAKE",
        },
        {
          default: 0,
          define: "MODE_FLIP_ENABLED",
          dependency: null,
          description: "Enable Mode Flip",
          label: "MODE_FLIP",
        },
        {
          default: 0,
          define: "MODE_FLOWHOLD_ENABLED",
          dependency: "OPTICALFLOW",
          description: "Enable Mode Flowhold",
          label: "MODE_FLOWHOLD",
        },
        {
          default: 0,
          define: "MODE_FOLLOW_ENABLED",
          dependency: "AC_AVOID",
          description: "Enable Mode Follow",
          label: "MODE_FOLLOW",
        },
        {
          default: 0,
          define: "MODE_GUIDED_NOGPS_ENABLED",
          dependency: null,
          description: "Enable Mode Guided NoGPS",
          label: "MODE_GUIDED_NOGPS",
        },
        {
          default: 0,
          define: "MODE_SPORT_ENABLED",
          dependency: null,
          description: "Enable Mode Sport",
          label: "MODE_SPORT",
        },
        {
          default: 0,
          define: "MODE_SYSTEMID_ENABLED",
          dependency: "Logging",
          description: "Enable Mode SystemID",
          label: "MODE_SYSTEMID",
        },
        {
          default: 0,
          define: "MODE_TURTLE_ENABLED",
          dependency: null,
          description: "Enable Mode Turtle",
          label: "MODE_TURTLE",
        },
        {
          default: 0,
          define: "MODE_ZIGZAG_ENABLED",
          dependency: null,
          description: "Enable Mode ZigZag",
          label: "MODE_ZIGZAG",
        },
      ],
    },
    {
      name: "Developer",
      options: [
        {
          default: 0,
          define: "AP_INERTIALSENSOR_KILL_IMU_ENABLED",
          dependency: null,
          description: "Allow IMUs to be disabled at runtime",
          label: "KILL_IMU",
        },
        {
          default: 0,
          define: "AP_CRASHDUMP_ENABLED",
          dependency: null,
          description: "Enable CrashCatcher",
          label: "CRASHCATCHER",
        },
      ],
    },
    {
      name: "ESC",
      options: [
        {
          default: 0,
          define: "AP_EXTENDED_ESC_TELEM_ENABLED",
          dependency: "DroneCAN",
          description: "Enable Extended ESC telemetry",
          label: "ESC_EXTENDED_TELM",
        },
        {
          default: 0,
          define: "HAL_PICCOLO_CAN_ENABLE",
          dependency: "DroneCAN",
          description: "Enable PiccoloCAN",
          label: "PICCOLOCAN",
        },
        {
          default: 0,
          define: "HAL_TORQEEDO_ENABLED",
          dependency: null,
          description: "Enable Torqeedo motors",
          label: "TORQEEDO",
        },
      ],
    },
    {
      name: "Filesystem",
      options: [
        {
          default: 0,
          define: "AP_FILESYSTEM_MISSION_ENABLED",
          dependency: null,
          description: "Enable @MISSION/ filesystem",
          label: "FILESYSTEM_MISSION",
        },
        {
          default: 0,
          define: "AP_FILESYSTEM_PARAM_ENABLED",
          dependency: null,
          description: "Enable @PARAM/ filesystem",
          label: "FILESYSTEM_PARAM",
        },
        {
          default: 0,
          define: "AP_FILESYSTEM_ROMFS_ENABLED",
          dependency: null,
          description: "Enable @ROMFS/ filesystem",
          label: "FILESYSTEM_ROMFS",
        },
        {
          default: 0,
          define: "AP_FILESYSTEM_SYS_ENABLED",
          dependency: null,
          description: "Enable @SYS/ filesystem",
          label: "FILESYSTEM_SYS",
        },
        {
          default: 0,
          define: "FORCE_APJ_DEFAULT_PARAMETERS",
          dependency: null,
          description: "Enable apj_tool parameter area",
          label: "APJ_TOOL_PARAMETERS",
        },
      ],
    },
    {
      name: "GPS Drivers",
      options: [
        {
          default: 0,
          define: "AP_GPS_ERB_ENABLED",
          dependency: null,
          description: "Enable ERB GPS",
          label: "ERB",
        },
        {
          default: 0,
          define: "AP_GPS_BLENDED_ENABLED",
          dependency: null,
          description: "Enable GPS Blending",
          label: "GPS_Blending",
        },
        {
          default: 0,
          define: "AP_GPS_GSOF_ENABLED",
          dependency: null,
          description: "Enable GSOF GPS",
          label: "GSOF",
        },
        {
          default: 0,
          define: "AP_GPS_MAV_ENABLED",
          dependency: null,
          description: "Enable MAVLink GPS",
          label: "MAV",
        },
        {
          default: 0,
          define: "AP_GPS_NMEA_ENABLED",
          dependency: null,
          description: "Enable NMEA GPS",
          label: "NMEA_GPS",
        },
        {
          default: 0,
          define: "AP_GPS_NMEA_UNICORE_ENABLED",
          dependency: "NMEA_GPS",
          description: "Enable NMEA Unicore GPS",
          label: "NMEA_UNICORE",
        },
        {
          default: 0,
          define: "AP_GPS_NOVA_ENABLED",
          dependency: null,
          description: "Enable NOVA GPS",
          label: "NOVA",
        },
        {
          default: 0,
          define: "AP_GPS_SBF_ENABLED",
          dependency: null,
          description: "Enable SBF GPS",
          label: "SBF",
        },
        {
          default: 0,
          define: "AP_GPS_SBP_ENABLED",
          dependency: null,
          description: "Enable SBP GPS",
          label: "SBP",
        },
        {
          default: 0,
          define: "AP_GPS_SBP2_ENABLED",
          dependency: "SBP",
          description: "Enable SBP2 GPS",
          label: "SBP2",
        },
        {
          default: 0,
          define: "AP_DRONECAN_SEND_GPS",
          dependency: "DroneCAN",
          description: "Enable Sending GPS data from Autopilot",
          label: "DroneCAN_GPS_Out",
        },
        {
          default: 0,
          define: "AP_GPS_SIRF_ENABLED",
          dependency: null,
          description: "Enable SiRF GPS",
          label: "SIRF",
        },
        {
          default: 1,
          define: "AP_GPS_UBLOX_ENABLED",
          dependency: null,
          description: "Enable U-blox GPS",
          label: "UBLOX",
        },
      ],
    },
    {
      name: "Generator",
      options: [
        {
          default: 0,
          define: "HAL_GENERATOR_ENABLED",
          dependency: null,
          description: "Enable Generator",
          label: "GENERATOR",
        },
        {
          default: 0,
          define: "AP_GENERATOR_IE_2400_ENABLED",
          dependency: "GENERATOR",
          description: "Enable IntelligentEnergy 2400",
          label: "GENERATOR_IE2400",
        },
        {
          default: 0,
          define: "AP_GENERATOR_IE_650_800_ENABLED",
          dependency: "GENERATOR",
          description: "Enable IntelligentEnergy 650 and 800",
          label: "GENERATOR_IE650",
        },
        {
          default: 0,
          define: "AP_GENERATOR_RICHENPOWER_ENABLED",
          dependency: "GENERATOR",
          description: "Enable Richenpower generator",
          label: "GENERATOR_RICHENPOWER",
        },
      ],
    },
    {
      name: "Gimbal",
      options: [
        {
          default: 0,
          define: "HAL_MOUNT_ALEXMOS_ENABLED",
          dependency: "MOUNT",
          description: "Enable Alexmos gimbal",
          label: "ALEXMOS",
        },
        {
          default: 0,
          define: "HAL_MOUNT_CADDX_ENABLED",
          dependency: "MOUNT",
          description: "Enable CADDX gimbal",
          label: "CADDX",
        },
        {
          default: 0,
          define: "HAL_MOUNT_ENABLED",
          dependency: null,
          description: "Enable Camera Mounts",
          label: "MOUNT",
        },
        {
          default: 0,
          define: "HAL_MOUNT_GREMSY_ENABLED",
          dependency: "MOUNT",
          description: "Enable Gremsy gimbal",
          label: "GREMSY",
        },
        {
          default: 0,
          define: "HAL_MOUNT_SERVO_ENABLED",
          dependency: "MOUNT",
          description: "Enable Servo gimbal",
          label: "SERVO",
        },
        {
          default: 0,
          define: "HAL_MOUNT_SIYI_ENABLED",
          dependency: "MOUNT",
          description: "Enable Siyi gimbal",
          label: "SIYI",
        },
        {
          default: 0,
          define: "HAL_SOLO_GIMBAL_ENABLED",
          dependency: "MOUNT",
          description: "Enable Solo gimbal",
          label: "SOLOGIMBAL",
        },
        {
          default: 0,
          define: "HAL_MOUNT_STORM32MAVLINK_ENABLED",
          dependency: "MOUNT",
          description: "Enable SToRM32 MAVLink gimbal",
          label: "STORM32_MAVLINK",
        },
        {
          default: 0,
          define: "HAL_MOUNT_STORM32SERIAL_ENABLED",
          dependency: "MOUNT",
          description: "Enable SToRM32 Serial gimbal",
          label: "STORM32_SERIAL",
        },
        {
          default: 0,
          define: "HAL_MOUNT_TOPOTEK_ENABLED",
          dependency: "MOUNT",
          description: "Enable Topotek gimbal",
          label: "TOPOTEK",
        },
        {
          default: 0,
          define: "HAL_MOUNT_VIEWPRO_ENABLED",
          dependency: "MOUNT",
          description: "Enable Viewpro gimbal",
          label: "VIEWPRO",
        },
        {
          default: 0,
          define: "HAL_MOUNT_XACTI_ENABLED",
          dependency: "MOUNT,DroneCAN",
          description: "Enable Xacti gimbal",
          label: "XACTI",
        },
      ],
    },
    {
      name: "ICE",
      options: [
        {
          default: 0,
          define: "AP_EFI_CURRAWONG_ECU_ENABLED",
          dependency: "EFI",
          description: "Enable Currawong ECU",
          label: "EFI_CURRAWONGECU",
        },
        {
          default: 0,
          define: "AP_EFI_DRONECAN_ENABLED",
          dependency: "EFI,DroneCAN",
          description: "Enable DroneCAN EFI",
          label: "EFI_DRONECAN",
        },
        {
          default: 0,
          define: "HAL_EFI_ENABLED",
          dependency: null,
          description: "Enable EFI monitoring",
          label: "EFI",
        },
        {
          default: 0,
          define: "AP_EFI_SERIAL_HIRTH_ENABLED",
          dependency: "EFI",
          description: "Enable Hirth ECU",
          label: "EFI_HIRTH",
        },
        {
          default: 0,
          define: "AP_ICENGINE_ENABLED",
          dependency: "RPM",
          description: "Enable Internal combustion engine support",
          label: "ICE Engine",
        },
        {
          default: 0,
          define: "AP_EFI_SERIAL_LUTAN_ENABLED",
          dependency: "EFI",
          description: "Enable Lutan EFI",
          label: "EFI_Lutan",
        },
        {
          default: 0,
          define: "AP_EFI_MAV_ENABLED",
          dependency: "EFI",
          description: "Enable MAVLink EFI",
          label: "EFI_MAV",
        },
        {
          default: 0,
          define: "AP_EFI_SERIAL_MS_ENABLED",
          dependency: "EFI",
          description: "Enable MegaSquirt EFI",
          label: "EFI_MegaSquirt",
        },
        {
          default: 0,
          define: "AP_EFI_NWPWU_ENABLED",
          dependency: "EFI",
          description: "Enable NMPMU EFI",
          label: "EFI_NMPWU",
        },
      ],
    },
    {
      name: "IMU",
      options: [
        {
          default: 0,
          define: "AP_INERTIALSENSOR_BATCHSAMPLER_ENABLED",
          dependency: null,
          description: "Enable Batch sampler",
          label: "BatchSampler",
        },
        {
          default: 0,
          define: "HAL_INS_TEMPERATURE_CAL_ENABLE",
          dependency: null,
          description: "Enable IMU Temperature calibration",
          label: "TEMPCAL",
        },
        {
          default: 0,
          define: "AP_INERTIALSENSOR_HARMONICNOTCH_ENABLED",
          dependency: null,
          description: "Enable InertialSensor harmonic notch filters",
          label: "HarmonicNotches",
        },
      ],
    },
    {
      name: "Ident",
      options: [
        {
          default: 0,
          define: "HAL_ADSB_ENABLED",
          dependency: null,
          description: "Enable ADSB",
          label: "ADSB",
        },
        {
          default: 0,
          define: "AP_AIS_ENABLED",
          dependency: null,
          description: "Enable AIS",
          label: "AIS",
        },
        {
          default: 0,
          define: "AP_OPENDRONEID_ENABLED",
          dependency: null,
          description: "Enable OpenDroneID (Remote ID)",
          label: "OpenDroneID",
        },
        {
          default: 0,
          define: "HAL_ADSB_SAGETECH_ENABLED",
          dependency: "ADSB",
          description: "Enable Sagetech ADSB",
          label: "ADSB_SAGETECH",
        },
        {
          default: 0,
          define: "HAL_ADSB_SAGETECH_MXS_ENABLED",
          dependency: "ADSB",
          description: "Enable Sagetech MXS ADSB",
          label: "ADSB_SAGETECH_MXS",
        },
        {
          default: 0,
          define: "HAL_ADSB_UAVIONIX_MAVLINK_ENABLED",
          dependency: "ADSB",
          description: "Enable UAvionix ADSB",
          label: "ADSB_UAVIONIX",
        },
        {
          default: 0,
          define: "HAL_ADSB_UCP_ENABLED",
          dependency: "ADSB",
          description: "Enable uAvionix UCP ADSB",
          label: "ADSB_UAVIONX_UCP",
        },
      ],
    },
    {
      name: "MAVLink",
      options: [
        {
          default: 0,
          define: "AP_MAVLINK_MSG_MOUNT_CONFIGURE_ENABLED",
          dependency: "MOUNT",
          description: "Enable Deprecated MOUNT_CONFIGURE message",
          label: "MAV_MSG_MOUNT_CONFIGURE",
        },
        {
          default: 0,
          define: "AP_MAVLINK_MSG_MOUNT_CONTROL_ENABLED",
          dependency: "MOUNT",
          description: "Enable Deprecated MOUNT_CONTROL message",
          label: "MAV_MSG_MOUNT_CONTROL",
        },
        {
          default: 0,
          define: "AP_MAVLINK_MSG_DEVICE_OP_ENABLED",
          dependency: null,
          description: "Enable DeviceOp MAVLink messages",
          label: "MAV_DEVICE_OP",
        },
        {
          default: 0,
          define: "HAL_HIGH_LATENCY2_ENABLED",
          dependency: null,
          description: "Enable HighLatency2 Support",
          label: "HIGHLAT2",
        },
        {
          default: 0,
          define: "AP_MAVLINK_FTP_ENABLED",
          dependency: null,
          description: "Enable MAVLink FTP protocol",
          label: "AP_MAVLINK_FTP_ENABLED",
        },
        {
          default: 0,
          define: "AP_MAVLINK_MAV_CMD_SET_HAGL_ENABLED",
          dependency: null,
          description: "Enable MAVLink HAGL command",
          label: "MAV_CMD_SET_HAGL",
        },
        {
          default: 0,
          define: "AP_MAVLINK_MSG_VIDEO_STREAM_INFORMATION_ENABLED",
          dependency: "Camera",
          description: "Enable MAVLink VIDEO_STREAM_INFORMATION message",
          label: "VIDEO_STREAM_INFORMATION",
        },
        {
          default: 0,
          define: "AP_MAVLINK_MSG_MISSION_REQUEST_ENABLED",
          dependency: null,
          description: "Enable MISSION_REQUEST MAVLink messages",
          label: "MAVLINK_MSG_MISSION_REQUEST",
        },
        {
          default: 0,
          define: "AP_MAVLINK_AUTOPILOT_VERSION_REQUEST_ENABLED",
          dependency: null,
          description: "Enable Old AUTOPILOT_VERSION_REQUEST mesage",
          label: "MAVLINK_VERSION_REQUEST",
        },
        {
          default: 0,
          define: "AC_POLYFENCE_FENCE_POINT_PROTOCOL_SUPPORT",
          dependency: "FENCE",
          description: "Enable Old MAVLink fence points protocol",
          label: "FENCEPOINT_PROTOCOL",
        },
        {
          default: 0,
          define: "AP_MAVLINK_RALLY_POINT_PROTOCOL_ENABLED",
          dependency: "RALLY",
          description: "Enable Old MAVLink rally points protocol",
          label: "RALLYPOINT_PROTOCOL",
        },
        {
          default: 0,
          define: "AP_MAVLINK_MAV_CMD_REQUEST_AUTOPILOT_CAPABILITIES_ENABLED",
          dependency: null,
          description: "Enable Old REQUEST_AUTOPILOT_CAPABILITIES command",
          label: "REQUEST_AUTOPILOT_CAPA",
        },
        {
          default: 0,
          define: "AP_MAVLINK_MSG_RC_CHANNELS_RAW_ENABLED",
          dependency: null,
          description: "Enable RC_CHANNELS_RAW MAVLink messages",
          label: "MAVLINK_MSG_RC_CHANNELS_RAW",
        },
        {
          default: 0,
          define: "AP_MAVLINK_MSG_HIL_GPS_ENABLED",
          dependency: "MAV",
          description: "Enable Receive HIL_GPS messages",
          label: "MAV_MSG_HIL_GPS",
        },
        {
          default: 0,
          define: "AP_MAVLINK_BATTERY2_ENABLED",
          dependency: null,
          description: "Enable Send old BATTERY2 message",
          label: "AP_MAVLINK_BATTERY2_ENABLED",
        },
        {
          default: 0,
          define: "AP_MAVLINK_MSG_RELAY_STATUS_ENABLED",
          dependency: "RELAY",
          description: "Enable Send RELAY_STATUS message",
          label: "MAV_MSG_RELAY_STATUS",
        },
        {
          default: 0,
          define: "AP_MAVLINK_MSG_SERIAL_CONTROL_ENABLED",
          dependency: null,
          description: "Enable Serial Control MAVLink messages",
          label: "MAV_MSG_SERIAL_CONTROL",
        },
        {
          default: 0,
          define: "AP_MAVLINK_SERVO_RELAY_ENABLED",
          dependency: "SERVORELAY_EVENTS",
          description: "Enable ServoRelay MAVLink messages",
          label: "MAV_SERVO_RELAY",
        },
      ],
    },
    {
      name: "MSP",
      options: [
        {
          default: 0,
          define: "AP_COMPASS_MSP_ENABLED",
          dependency: "MSP,OSD",
          description: "Enable MSP compass",
          label: "MSP_COMPASS",
        },
        {
          default: 0,
          define: "HAL_WITH_MSP_DISPLAYPORT",
          dependency: "MSP,OSD",
          description: "Enable MSP DisplayPort OSD (aka CANVAS MODE)",
          label: "MSP_DISPLAYPORT",
        },
        {
          default: 0,
          define: "HAL_MSP_GPS_ENABLED",
          dependency: "MSP,OSD",
          description: "Enable MSP GPS",
          label: "MSP_GPS",
        },
        {
          default: 0,
          define: "HAL_MSP_OPTICALFLOW_ENABLED",
          dependency: "MSP,OSD,OPTICALFLOW",
          description: "Enable MSP OpticalFlow",
          label: "MSP_OPTICALFLOW",
        },
        {
          default: 0,
          define: "HAL_MSP_RANGEFINDER_ENABLED",
          dependency: "MSP,OSD,RANGEFINDER",
          description: "Enable MSP rangefinder",
          label: "MSP_RANGEFINDER",
        },
        {
          default: 0,
          define: "HAL_MSP_SENSORS_ENABLED",
          dependency:
            "MSP_GPS,MSP_BARO,MSP_COMPASS,MSP_AIRSPEED,MSP,MSP_OPTICALFLOW,MSP_RANGEFINDER,OSD",
          description: "Enable MSP sensors",
          label: "MSP_SENSORS",
        },
        {
          default: 0,
          define: "HAL_MSP_ENABLED",
          dependency: "OSD",
          description: "Enable MSP telemetry and MSP OSD",
          label: "MSP",
        },
      ],
    },
    {
      name: "Mission",
      options: [
        {
          default: 0,
          define: "AP_MISSION_NAV_PAYLOAD_PLACE_ENABLED",
          dependency: null,
          description: "Enable NAV_PAYLOAD_PLACE",
          label: "MISSION_NAV_PAYLOAD_PLACE",
        },
      ],
    },
    {
      name: "Networking",
      options: [
        {
          default: 0,
          define: "AP_NETWORKING_CAN_MCAST_ENABLED",
          dependency: null,
          description: "Enable CAN multicast bridge",
          label: "CAN MCAST",
        },
        {
          default: 0,
          define: "AP_NETWORKING_BACKEND_PPP",
          dependency: null,
          description: "Enable PPP networking",
          label: "PPP",
        },
      ],
    },
    {
      name: "Notify",
      options: [
        {
          default: 0,
          define: "HAL_DISPLAY_ENABLED",
          dependency: null,
          description: "Enable I2C Displays",
          label: "DISPLAY",
        },
        {
          default: 0,
          define: "AP_NOTIFY_MAVLINK_LED_CONTROL_SUPPORT_ENABLED",
          dependency: null,
          description: "Enable MAVLink LED control",
          label: "LED_CONTROL",
        },
        {
          default: 0,
          define: "AP_NOTIFY_MAVLINK_PLAY_TUNE_SUPPORT_ENABLED",
          dependency: null,
          description: "Enable MAVLink Play Tune command",
          label: "PLAY_TUNE",
        },
        {
          default: 0,
          define: "AP_NOTIFY_NCP5623_ENABLED",
          dependency: null,
          description: "Enable NCP5623 LED",
          label: "NOTIFY_NCP5623",
        },
        {
          default: 0,
          define: "AP_NOTIFY_NEOPIXEL_ENABLED",
          dependency: null,
          description: "Enable NeoPixel LED strings",
          label: "NOTIFY_NEOPIXEL",
        },
        {
          default: 0,
          define: "AP_NOTIFY_PROFILED_ENABLED",
          dependency: null,
          description: "Enable ProfiLED",
          label: "NOTIFY_PROFILED",
        },
        {
          default: 0,
          define: "AP_NOTIFY_PROFILED_SPI_ENABLED",
          dependency: null,
          description: "Enable ProfiLED (SPI)",
          label: "NOTIFY_PROFILED_SPI",
        },
        {
          default: 0,
          define: "AP_NOTIFY_TONEALARM_ENABLED",
          dependency: null,
          description: "Enable PWM tone alarm",
          label: "TONEALARM",
        },
      ],
    },
    {
      name: "OSD",
      options: [
        {
          default: 0,
          define: "OSD_ENABLED",
          dependency: null,
          description: "Enable OSD",
          label: "OSD",
        },
        {
          default: 0,
          define: "AP_OSD_LINK_STATS_EXTENSIONS_ENABLED",
          dependency: "OSD,RC_CRSF,MSP",
          description: "Enable OSD panels with extended link stats data",
          label: "OSD_EXTENDED_LINK_STATS",
        },
        {
          default: 0,
          define: "OSD_PARAM_ENABLED",
          dependency: null,
          description: "Enable OSD param",
          label: "OSD_PARAM",
        },
        {
          default: 0,
          define: "HAL_PLUSCODE_ENABLE",
          dependency: "OSD",
          description: "Enable PlusCode",
          label: "PLUSCODE",
        },
        {
          default: 0,
          define: "HAL_OSD_SIDEBAR_ENABLE",
          dependency: "OSD",
          description: "Enable Scrolling sidebars",
          label: "OSD_SIDEBARS",
        },
      ],
    },
    {
      name: "Other",
      options: [
        {
          default: 0,
          define: "COMPASS_CAL_ENABLED",
          dependency: null,
          description: 'Enable "Tumble" compass calibration',
          label: "COMPASS_CAL",
        },
        {
          default: 0,
          define: "AP_BOOTLOADER_FLASHING_ENABLED",
          dependency: "FILESYSTEM_ROMFS",
          description: "Enable Bootloader flashing",
          label: "BOOTLOADER_FLASHING",
        },
        {
          default: 0,
          define: "HAL_BUTTON_ENABLED",
          dependency: null,
          description: "Enable Buttons",
          label: "Buttons",
        },
        {
          default: 0,
          define: "AP_CUSTOMROTATIONS_ENABLED",
          dependency: null,
          description: "Enable Custom  sensor rotations",
          label: "CUSTOM_ROTATIONS",
        },
        {
          default: 0,
          define: "AP_DRONECAN_SERIAL_ENABLED",
          dependency: "DroneCAN,SERIALDEVICE_REGISTER",
          description: "Enable DroneCAN virtual serial ports",
          label: "DRONECAN_SERIAL",
        },
        {
          default: 0,
          define: "AP_FILESYSTEM_FORMAT_ENABLED",
          dependency: null,
          description: "Enable Formatting of microSD cards",
          label: "SDCARD_FORMATTING",
        },
        {
          default: 0,
          define: "HAL_GYROFFT_ENABLED",
          dependency: null,
          description: "Enable In-Flight gyro FFT calculations",
          label: "GyroFFT",
        },
        {
          default: 0,
          define: "HAL_LOGGING_ENABLED",
          dependency: null,
          description: "Enable Logging",
          label: "Logging",
        },
        {
          default: 0,
          define: "AP_SCRIPTING_ENABLED",
          dependency: null,
          description: "Enable Lua Scripting",
          label: "SCRIPTING",
        },
        {
          default: 0,
          define: "AP_SCRIPTING_SERIALDEVICE_ENABLED",
          dependency: "SCRIPTING,SERIALDEVICE_REGISTER",
          description: "Enable Lua serial device simulation",
          label: "SCRIPTING_SERIALDEVICE",
        },
        {
          default: 0,
          define: "HAL_NMEA_OUTPUT_ENABLED",
          dependency: null,
          description: "Enable NMEA output",
          label: "NMEA_OUTPUT",
        },
        {
          default: 0,
          define: "AP_SERIALMANAGER_REGISTER_ENABLED",
          dependency: null,
          description: "Enable Serial device registration",
          label: "SERIALDEVICE_REGISTER",
        },
        {
          default: 0,
          define: "AP_CAN_SLCAN_ENABLED",
          dependency: null,
          description: "Enable SLCAN serial protocol",
          label: "SLCAN",
        },
        {
          default: 0,
          define: "AP_SDCARD_STORAGE_ENABLED",
          dependency: null,
          description: "Enable Storing mission on microSD cards",
          label: "SDCARD_MISSION",
        },
      ],
    },
    {
      name: "Payload",
      options: [
        {
          default: 0,
          define: "AP_WINCH_DAIWA_ENABLED",
          dependency: "WINCH",
          description: "Enable DAIWA Winch",
          label: "WINCH_DAIWA",
        },
        {
          default: 0,
          define: "AP_GRIPPER_ENABLED",
          dependency: null,
          description: "Enable Gripper",
          label: "GRIPPER",
        },
        {
          default: 0,
          define: "AP_LANDINGGEAR_ENABLED",
          dependency: null,
          description: "Enable Landing Gear",
          label: "LANDING_GEAR",
        },
        {
          default: 0,
          define: "AP_WINCH_PWM_ENABLED",
          dependency: "WINCH",
          description: "Enable PWM Winch",
          label: "WINCH_PWM",
        },
        {
          default: 0,
          define: "AP_RELAY_ENABLED",
          dependency: null,
          description: "Enable Relays",
          label: "RELAY",
        },
        {
          default: 0,
          define: "AP_SERVORELAYEVENTS_ENABLED",
          dependency: null,
          description: "Enable Servo/Relay Event",
          label: "SERVORELAY_EVENTS",
        },
        {
          default: 0,
          define: "HAL_SPRAYER_ENABLED",
          dependency: null,
          description: "Enable Sprayer",
          label: "SPRAYER",
        },
        {
          default: 0,
          define: "AP_WINCH_ENABLED",
          dependency: null,
          description: "Enable Winch",
          label: "WINCH",
        },
      ],
    },
    {
      name: "Plane",
      options: [
        {
          default: 0,
          define: "AP_ADVANCEDFAILSAFE_ENABLED",
          dependency: null,
          description: "Enable Advanced Failsafe",
          label: "ADVANCED_FAILSAFE",
        },
        {
          default: 0,
          define: "AP_PLANE_BLACKBOX_LOGGING",
          dependency: null,
          description: "Enable Blackbox logging",
          label: "PLANE_BLACKBOX",
        },
        {
          default: 0,
          define: "HAL_LANDING_DEEPSTALL_ENABLED",
          dependency: null,
          description: "Enable Deepstall landing",
          label: "DEEPSTALL",
        },
        {
          default: 0,
          define: "AP_PLANE_GLIDER_PULLUP_ENABLED",
          dependency: null,
          description: "Enable Glider pullup support",
          label: "PLANE_GLIDER_PULLUP",
        },
        {
          default: 0,
          define: "AP_PLANE_OFFBOARD_GUIDED_SLEW_ENABLED",
          dependency: null,
          description: "Enable Offboard-guided slew commands",
          label: "PLANE_GUIDED_SLEW",
        },
        {
          default: 0,
          define: "HAL_QUADPLANE_ENABLED",
          dependency: null,
          description: "Enable QuadPlane",
          label: "QUADPLANE",
        },
        {
          default: 0,
          define: "QAUTOTUNE_ENABLED",
          dependency: "QUADPLANE",
          description: "Enable QuadPlane AUTOTUNE",
          label: "QAUTOTUNE",
        },
        {
          default: 0,
          define: "HAL_SOARING_ENABLED",
          dependency: null,
          description: "Enable Soaring",
          label: "SOARING",
        },
        {
          default: 0,
          define: "AP_PLANE_SYSTEMID_ENABLED",
          dependency: null,
          description: "Enable systemID support for quadplanes",
          label: "PLANE_SYSTEMID",
        },
        {
          default: 0,
          define: "AP_TUNING_ENABLED",
          dependency: null,
          description: "Enable TX-based tuning parameter adjustments",
          label: "AP_TX_TUNING",
        },
        {
          default: 0,
          define: "AP_QUICKTUNE_ENABLED",
          dependency: null,
          description: "Enable VTOL quicktune",
          label: "QUICKTUNE",
        },
      ],
    },
    {
      name: "Precision Landing",
      options: [
        {
          default: 0,
          define: "AC_PRECLAND_COMPANION_ENABLED",
          dependency: "PrecLand",
          description: "Enable Companion computer precision landing ",
          label: "PrecLand - Companion",
        },
        {
          default: 0,
          define: "AC_PRECLAND_IRLOCK_ENABLED",
          dependency: "PrecLand",
          description: "Enable IRLock precision landing support",
          label: "PrecLand - IRLock",
        },
        {
          default: 0,
          define: "AC_PRECLAND_ENABLED",
          dependency: null,
          description: "Enable Precision landing support",
          label: "PrecLand",
        },
      ],
    },
    {
      name: "Proximity",
      options: [
        {
          default: 0,
          define: "AP_PROXIMITY_CYGBOT_ENABLED",
          dependency: "PROXIMITY",
          description: "Enable Cygbot D1 Proximity Sensors",
          label: "PROXIMITY_CYGBOT",
        },
        {
          default: 0,
          define: "AP_PROXIMITY_DRONECAN_ENABLED",
          dependency: "PROXIMITY,DroneCAN",
          description: "Enable DroneCAN Proximity Sensors",
          label: "PROXIMITY_DRONECAN",
        },
        {
          default: 0,
          define: "AP_PROXIMITY_HEXSOONRADAR_ENABLED",
          dependency: "PROXIMITY",
          description: "Enable Hexsoon Radar Proximity Sensors",
          label: "PROXIMITY_HEXSOONRADAR_ENABLED",
        },
        {
          default: 0,
          define: "AP_PROXIMITY_LIGHTWARE_SF40C_ENABLED",
          dependency: "PROXIMITY",
          description: "Enable LightWare SF40C Proximity Sensors",
          label: "PROXIMITY_LIGHTWARE_SF40C",
        },
        {
          default: 0,
          define: "AP_PROXIMITY_LIGHTWARE_SF45B_ENABLED",
          dependency: "PROXIMITY",
          description: "Enable LightWare SF45B Proximity Sensors",
          label: "PROXIMITY_LIGHTWARE_SF45B",
        },
        {
          default: 0,
          define: "AP_PROXIMITY_MAV_ENABLED",
          dependency: "PROXIMITY",
          description: "Enable MAVLink Proximity Sensors",
          label: "PROXIMITY_MAV",
        },
        {
          default: 0,
          define: "AP_PROXIMITY_MR72_ENABLED",
          dependency: "PROXIMITY",
          description: "Enable NanoRadar MR72 Proximity Sensors",
          label: "PROXIMITY_MR72_ENABLED",
        },
        {
          default: 0,
          define: "HAL_PROXIMITY_ENABLED",
          dependency: null,
          description: "Enable Proximity",
          label: "PROXIMITY",
        },
        {
          default: 0,
          define: "AP_PROXIMITY_RPLIDARA2_ENABLED",
          dependency: "PROXIMITY",
          description: "Enable RPLidarA2 Proximity Sensors",
          label: "PROXIMITY_RPLIDARA2",
        },
        {
          default: 0,
          define: "AP_PROXIMITY_TERARANGERTOWEREVO_ENABLED",
          dependency: "PROXIMITY",
          description: "Enable TerraRangerTower Evo Proximity Sensors",
          label: "PROXIMITY_TERRARANGERTOWEREVO",
        },
        {
          default: 0,
          define: "AP_PROXIMITY_TERARANGERTOWER_ENABLED",
          dependency: "PROXIMITY",
          description: "Enable TerraRangerTower Proximity Sensors",
          label: "PROXIMITY_TERRARANGERTOWER",
        },
        {
          default: 0,
          define: "AP_PROXIMITY_RANGEFINDER_ENABLED",
          dependency: "PROXIMITY,RANGEFINDER",
          description: "Use RangeFinders as proximity sensors",
          label: "PROXIMITY_RANGEFINDER",
        },
      ],
    },
    {
      name: "RC",
      options: [
        {
          default: 0,
          define: "AP_RCPROTOCOL_CRSF_ENABLED",
          dependency: "RC_Protocol",
          description: "Enable CRSF",
          label: "RC_CRSF",
        },
        {
          default: 0,
          define: "AP_RCPROTOCOL_GHST_ENABLED",
          dependency: "RC_Protocol",
          description: "Enable Ghost",
          label: "RC_GHST",
        },
        {
          default: 0,
          define: "AP_RCPROTOCOL_IBUS_ENABLED",
          dependency: "RC_Protocol",
          description: "Enable IBus",
          label: "RC_IBUS",
        },
        {
          default: 0,
          define: "AP_RCPROTOCOL_MAVLINK_RADIO_ENABLED",
          dependency: "RC_Protocol",
          description: "Enable MAVLink",
          label: "RC_MAVLINK_RADIO",
        },
        {
          default: 0,
          define: "AP_RCPROTOCOL_PPMSUM_ENABLED",
          dependency: "RC_Protocol",
          description: "Enable PPMSum",
          label: "RC_PPMSUM",
        },
        {
          default: 0,
          define: "AP_RCPROTOCOL_SBUS_ENABLED",
          dependency: "RC_Protocol",
          description: "Enable SBUS",
          label: "RC_SBUS",
        },
        {
          default: 0,
          define: "AP_RCPROTOCOL_ENABLED",
          dependency: null,
          description: "Enable Serial RC Protocols",
          label: "RC_Protocol",
        },
        {
          default: 0,
          define: "AP_RCPROTOCOL_SRXL_ENABLED",
          dependency: "RC_Protocol",
          description: "Enable SRXL",
          label: "RC_SRXL",
        },
        {
          default: 0,
          define: "AP_RCPROTOCOL_SRXL2_ENABLED",
          dependency: "RC_Protocol",
          description: "Enable SRXL2",
          label: "RC_SRXL2",
        },
        {
          default: 0,
          define: "AP_RCPROTOCOL_ST24_ENABLED",
          dependency: "RC_Protocol",
          description: "Enable ST24",
          label: "RC_ST24",
        },
        {
          default: 0,
          define: "AP_RCPROTOCOL_SUMD_ENABLED",
          dependency: "RC_Protocol",
          description: "Enable SUMD",
          label: "RC_SUMD",
        },
        {
          default: 0,
          define: "AP_RSSI_ENABLED",
          dependency: null,
          description: "RSSI",
          label: "RSSI",
        },
      ],
    },
    {
      name: "Rangefinder",
      options: [
        {
          default: 0,
          define: "AP_RANGEFINDER_ANALOG_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - Analog",
          label: "RANGEFINDER_ANALOG",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_BENEWAKE_CAN_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - Benewake (CAN)",
          label: "RANGEFINDER_BENEWAKE_CAN",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_BENEWAKE_TF03_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - Benewake - TF03",
          label: "RANGEFINDER_BENEWAKE_TF03",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_BENEWAKE_TFMINI_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - Benewake - TFMini",
          label: "RFND_BENEWAKE_TFMINI",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_BENEWAKE_TFMINIPLUS_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - Benewake - TFMiniPlus",
          label: "RFND_BENEWAKE_TFMINIPLUS",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_BENEWAKE_TF02_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - Benewake -TF02",
          label: "RANGEFINDER_BENEWAKE_TF02",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_BLPING_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - BLPing",
          label: "RANGEFINDER_BLPING",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_DRONECAN_ENABLED",
          dependency: "RANGEFINDER,DroneCAN",
          description: "Enable Rangefinder - DroneCAN",
          label: "RANGEFINDER_DRONECAN",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_GYUS42V2_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - GYUS42V2",
          label: "RANGEFINDER_GYUS42V2",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_HC_SR04_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - HC_SR04",
          label: "RANGEFINDER_HC_SR04",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_HEXSOONRADAR_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - Hexsoon Radar",
          label: "RANGEFINDER_HEXSOONRADAR",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_JRE_SERIAL_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - JRE_SERIAL",
          label: "RANGEFINDER_JRE_SERIAL",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_LANBAO_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - Lanbao",
          label: "RANGEFINDER_LANBAO",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_LEDDARONE_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - LeddarOne",
          label: "RANGEFINDER_LEDDARONE",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_LEDDARVU8_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - LeddarVU8",
          label: "RANGEFINDER_LEDDARVU8",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_LWI2C_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - Lightware (i2c)",
          label: "RANGEFINDER_LWI2C",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_LIGHTWARE_SERIAL_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - Lightware (serial)",
          label: "RANGEFINDER_LIGHTWARE_SERIAL",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_LUA_ENABLED",
          dependency: "RANGEFINDER,SCRIPTING",
          description: "Enable Rangefinder - Lua Scripting",
          label: "RANGEFINDER_LUA",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_MAVLINK_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - MAVLink",
          label: "RANGEFINDER_MAVLINK",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_MAXBOTIX_SERIAL_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - MaxBotix (serial)",
          label: "RANGEFINDER_MAXBOTIX_SERIAL",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_MAXSONARI2CXL_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - MaxSonarI2CXL",
          label: "RANGEFINDER_MAXSONARI2CXL",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_NMEA_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - NMEA",
          label: "RANGEFINDER_NMEA",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_NOOPLOOP_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - Nooploop TOF P/F",
          label: "RANGEFINDER_NOOPLOOP",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_NRA24_CAN_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - NRA24 CAN",
          label: "RANGEFINDER_NRA24_CAN",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_PULSEDLIGHTLRF_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - PulsedLightLRF",
          label: "RANGEFINDER_PULSEDLIGHTLRF",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_PWM_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - PWM",
          label: "RANGEFINDER_PWM",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_RDS02UF_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - RDS02UF",
          label: "RANGEFINDER_RDS02UF",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_TERARANGER_SERIAL_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - TeraRanger Serial",
          label: "RANGEFINDER_TR_SERIAL",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_TRI2C_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - TeraRangerI2C",
          label: "RANGEFINDER_TRI2C",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_TOFSENSEF_I2C_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - ToFSense-F I2C",
          label: "RANGEFINDER_TOFSF_I2C",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_TOFSENSEP_CAN_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - ToFSense-P CAN",
          label: "RANGEFINDER_TOFSP_CAN",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_USD1_CAN_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - USD1 (CAN)",
          label: "RANGEFINDER_USD1_CAN",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_USD1_SERIAL_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - USD1 (SERIAL)",
          label: "RANGEFINDER_USD1_SERIAL",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_VL53L0X_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - VL53L0X",
          label: "RANGEFINDER_VL53L0X",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_VL53L1X_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - VL53L1X",
          label: "RANGEFINDER_VL53L1X",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_WASP_ENABLED",
          dependency: "RANGEFINDER",
          description: "Enable Rangefinder - Wasp",
          label: "RANGEFINDER_WASP",
        },
        {
          default: 0,
          define: "AP_RANGEFINDER_ENABLED",
          dependency: null,
          description: "Enable Rangefinders",
          label: "RANGEFINDER",
        },
      ],
    },
    {
      name: "Rover",
      options: [
        {
          default: 0,
          define: "AP_ROVER_ADVANCED_FAILSAFE_ENABLED",
          dependency: "ADVANCED_FAILSAFE",
          description: "Enable Advanced Failsafe",
          label: "ROVER_ADVANCED_FAILSAFE",
        },
      ],
    },
    {
      name: "Safety",
      options: [
        {
          default: 2,
          define: "AP_FENCE_ENABLED",
          dependency: null,
          description: "Enable Geofences",
          label: "FENCE",
        },
        {
          default: 0,
          define: "AP_AVOIDANCE_ENABLED",
          dependency: "FENCE",
          description: "Enable Object Avoidance",
          label: "AC_AVOID",
        },
        {
          default: 0,
          define: "AP_OAPATHPLANNER_ENABLED",
          dependency: "FENCE",
          description: "Enable Object Avoidance Path Planner",
          label: "AC_OAPATHPLANNER",
        },
        {
          default: 0,
          define: "HAL_PARACHUTE_ENABLED",
          dependency: null,
          description: "Enable Parachute",
          label: "PARACHUTE",
        },
        {
          default: 0,
          define: "HAL_RALLY_ENABLED",
          dependency: null,
          description: "Enable Rally points",
          label: "RALLY",
        },
      ],
    },
    {
      name: "Sensors",
      options: [
        {
          default: 1,
          define: "AP_AIRSPEED_ENABLED",
          dependency: null,
          description: "Enable Airspeed Sensors",
          label: "AIRSPEED",
        },
        {
          default: 0,
          define: "AP_BEACON_ENABLED",
          dependency: null,
          description: "Enable Beacon",
          label: "BEACON",
        },
        {
          default: 0,
          define: "AP_RPM_DRONECAN_ENABLED",
          dependency: "RPM,GENERATOR,DroneCAN",
          description: "Enable DroneCAN-based RPM sensors",
          label: "RPM_DRONECAN",
        },
        {
          default: 0,
          define: "AP_RPM_GENERATOR_ENABLED",
          dependency: "RPM,GENERATOR",
          description: "Enable Generator RPM sensors",
          label: "RPM_GENERATOR",
        },
        {
          default: 0,
          define: "GPS_MOVING_BASELINE",
          dependency: null,
          description: "Enable GPS Moving Baseline",
          label: "GPS_MOVING_BASELINE",
        },
        {
          default: 0,
          define: "AP_OPTICALFLOW_ENABLED",
          dependency: null,
          description: "Enable Optical Flow",
          label: "OPTICALFLOW",
        },
        {
          default: 0,
          define: "AP_OPTICALFLOW_CXOF_ENABLED",
          dependency: "OPTICALFLOW",
          description: "Enable Optical flow CXOF Sensor",
          label: "OPTICALFLOW_CXOF",
        },
        {
          default: 0,
          define: "AP_OPTICALFLOW_HEREFLOW_ENABLED",
          dependency: "OPTICALFLOW,DroneCAN",
          description: "Enable Optical flow HereFlow Sensor",
          label: "OPTICALFLOW_HEREFLOW",
        },
        {
          default: 0,
          define: "AP_OPTICALFLOW_MAV_ENABLED",
          dependency: "OPTICALFLOW",
          description: "Enable Optical flow MAVLink Sensor",
          label: "OPTICALFLOW_MAV",
        },
        {
          default: 0,
          define: "AP_OPTICALFLOW_ONBOARD_ENABLED",
          dependency: "OPTICALFLOW",
          description: "Enable Optical flow ONBOARD Sensor",
          label: "OPTICALFLOW_ONBOARD",
        },
        {
          default: 0,
          define: "AP_OPTICALFLOW_PIXART_ENABLED",
          dependency: "OPTICALFLOW",
          description: "Enable Optical flow PIXART Sensor",
          label: "OPTICALFLOW_PIXART",
        },
        {
          default: 0,
          define: "AP_OPTICALFLOW_PX4FLOW_ENABLED",
          dependency: "OPTICALFLOW",
          description: "Enable Optical flow PX4FLOW Sensor",
          label: "OPTICALFLOW_PX4FLOW",
        },
        {
          default: 0,
          define: "AP_OPTICALFLOW_UPFLOW_ENABLED",
          dependency: "OPTICALFLOW",
          description: "Enable Optical flow UPFLOW Sensor",
          label: "OPTICALFLOW_UPFLOW",
        },
        {
          default: 0,
          define: "AP_RPM_EFI_ENABLED",
          dependency: "RPM,EFI",
          description: "Enable RPM EFI sensors",
          label: "RPM_EFI",
        },
        {
          default: 0,
          define: "AP_RPM_ESC_TELEM_ENABLED",
          dependency: "RPM",
          description: "Enable RPM ESC Telemetry sensors",
          label: "RPM_ESC_TELEM",
        },
        {
          default: 0,
          define: "AP_RPM_HARMONICNOTCH_ENABLED",
          dependency: "RPM,HarmonicNotches",
          description: "Enable RPM Harmonic Notch sensors",
          label: "RPM_HARMONIC_NOTCH",
        },
        {
          default: 0,
          define: "AP_RPM_PIN_ENABLED",
          dependency: "RPM",
          description: "Enable RPM Pin-based sensors",
          label: "RPM_PIN",
        },
        {
          default: 0,
          define: "AP_RPM_ENABLED",
          dependency: null,
          description: "Enable RPM sensors",
          label: "RPM",
        },
        {
          default: 0,
          define: "AP_SERIALMANAGER_IMUOUT_ENABLED",
          dependency: null,
          description: "Enable Send raw IMU data on a serial port",
          label: "IMU_ON_UART",
        },
        {
          default: 0,
          define: "AP_TEMPERATURE_SENSOR_MCP9600_ENABLED",
          dependency: "TEMP",
          description: "Enable Temp Sensor - MCP9600",
          label: "TEMP_MCP9600",
        },
        {
          default: 0,
          define: "AP_TEMPERATURE_SENSOR_MLX90614_ENABLED",
          dependency: "TEMP",
          description: "Enable Temp Sensor - MLX90614",
          label: "TEMP_MLX90614",
        },
        {
          default: 0,
          define: "AP_TEMPERATURE_SENSOR_TSYS01_ENABLED",
          dependency: "TEMP",
          description: "Enable Temp Sensor - TSYS01",
          label: "TEMP_TSYS01",
        },
        {
          default: 0,
          define: "AP_TEMPERATURE_SENSOR_TSYS03_ENABLED",
          dependency: "TEMP",
          description: "Enable Temp Sensor - TSYS03",
          label: "TEMP_TSYS03",
        },
        {
          default: 0,
          define: "AP_TEMPERATURE_SENSOR_ENABLED",
          dependency: null,
          description: "Enable Temperature Sensors",
          label: "TEMP",
        },
      ],
    },
    {
      name: "Telemetry",
      options: [
        {
          default: 0,
          define: "AP_RC_CHANNEL_AUX_FUNCTION_STRINGS_ENABLED",
          dependency: null,
          description: "Enable Auxilliary function activation text messages",
          label: "AUX_FUNCTION_STRINGS",
        },
        {
          default: 0,
          define: "HAL_WITH_FRSKY_TELEM_BIDIRECTIONAL",
          dependency: "FrSky SPort",
          description: "Enable bidirectional FrSky telemetry",
          label: "Bidirectional FrSky Telemetry",
        },
        {
          default: 0,
          define: "HAL_CRSF_TELEM_ENABLED",
          dependency: "FrSky SPort PassThrough,FrSky,FrSky SPort,RC_CRSF",
          description: "Enable CRSF telemetry",
          label: "CRSF",
        },
        {
          default: 0,
          define: "HAL_CRSF_TELEM_TEXT_SELECTION_ENABLED",
          dependency:
            "CRSF,OSD_PARAM,FrSky SPort PassThrough,FrSky,FrSky SPort",
          description: "Enable CRSF text param selection",
          label: "CRSFText",
        },
        {
          default: 0,
          define: "AP_FRSKY_TELEM_ENABLED",
          dependency: null,
          description: "Enable FrSky telemetry",
          label: "FrSky",
        },
        {
          default: 0,
          define: "AP_FRSKY_D_TELEM_ENABLED",
          dependency: "FrSky",
          description: "Enable FrSkyD telemetry",
          label: "FrSky D",
        },
        {
          default: 0,
          define: "AP_FRSKY_SPORT_PASSTHROUGH_ENABLED",
          dependency: "FrSky SPort,FrSky",
          description: "Enable FrSkySPort pass-through telemetry",
          label: "FrSky SPort PassThrough",
        },
        {
          default: 0,
          define: "AP_FRSKY_SPORT_TELEM_ENABLED",
          dependency: "FrSky",
          description: "Enable FrSkySPort telemetry",
          label: "FrSky SPort",
        },
        {
          default: 0,
          define: "AP_GHST_TELEM_ENABLED",
          dependency: "RC_GHST",
          description: "Enable Ghost telemetry",
          label: "GHST",
        },
        {
          default: 0,
          define: "HAL_HOTT_TELEM_ENABLED",
          dependency: null,
          description: "Enable HOTT telemetry",
          label: "HOTT",
        },
        {
          default: 0,
          define: "AP_IBUS_TELEM_ENABLED",
          dependency: null,
          description: "Enable i-BUS telemetry",
          label: "i-BUS",
        },
        {
          default: 0,
          define: "AP_LTM_TELEM_ENABLED",
          dependency: null,
          description: "Enable LTM telemetry",
          label: "LTM",
        },
        {
          default: 0,
          define: "HAL_SPEKTRUM_TELEM_ENABLED",
          dependency: null,
          description: "Enable Spektrum telemetry",
          label: "SPEKTRUM",
        },
      ],
    },
    {
      name: "VTOL Frame",
      options: [
        {
          default: 0,
          define: "AP_MOTORS_FRAME_DECA_ENABLED",
          dependency: null,
          description: "DECA",
          label: "DECA",
        },
        {
          default: 0,
          define: "AP_MOTORS_FRAME_DODECAHEXA_ENABLED",
          dependency: null,
          description: "DODECAHEXA",
          label: "DODECAHEXA",
        },
        {
          default: 0,
          define: "AP_MOTORS_FRAME_HEXA_ENABLED",
          dependency: null,
          description: "HEXA",
          label: "HEXA",
        },
        {
          default: 0,
          define: "AP_MOTORS_FRAME_OCTA_ENABLED",
          dependency: null,
          description: "OCTA",
          label: "OCTA",
        },
        {
          default: 0,
          define: "AP_MOTORS_FRAME_OCTAQUAD_ENABLED",
          dependency: null,
          description: "OCTAQUAD",
          label: "OCTAQUAD",
        },
        {
          default: 1,
          define: "AP_MOTORS_FRAME_QUAD_ENABLED",
          dependency: null,
          description: "QUADS(BI,TRI also)",
          label: "QUAD",
        },
        {
          default: 0,
          define: "AP_MOTORS_FRAME_Y6_ENABLED",
          dependency: null,
          description: "Y6",
          label: "Y6",
        },
      ],
    },
    {
      name: "VTX",
      options: [
        {
          default: 0,
          define: "AP_TRAMP_ENABLED",
          dependency: "VIDEO_TX",
          description: "Enable IRC Tramp VTX control",
          label: "TRAMP",
        },
        {
          default: 0,
          define: "AP_SMARTAUDIO_ENABLED",
          dependency: "VIDEO_TX",
          description: "Enable SmartAudio VTX contol",
          label: "SMARTAUDIO",
        },
        {
          default: 0,
          define: "AP_VIDEOTX_ENABLED",
          dependency: null,
          description: "Enable VideoTX control",
          label: "VIDEO_TX",
        },
      ],
    },
  ],
};

let defaults904 = [
    "!AC_PAYLOAD_PLACE_ENABLED",
    "!AC_POLYFENCE_CIRCLE_INT_SUPPORT_ENABLED",
    "!AC_POLYFENCE_FENCE_POINT_PROTOCOL_SUPPORT",
    "!AC_PRECLAND_ENABLED",
    "!AC_PRECLAND_IRLOCK_ENABLED",
    "!AC_PRECLAND_MAVLINK_ENABLED",
    "!AP_ADSB_AVOIDANCE_ENABLED",
    "!HAL_ADSB_ENABLED",
    "!HAL_ADSB_SAGETECH_ENABLED",
    "!HAL_ADSB_SAGETECH_MXS_ENABLED",
    "!HAL_ADSB_UAVIONIX_MAVLINK_ENABLED",
    "!HAL_ADSB_UCP_ENABLED",
    "!AP_ADVANCEDFAILSAFE_ENABLED",
    "!AP_AIRSPEED_ANALOG_ENABLED",
    "!AP_AIRSPEED_ASP5033_ENABLED",
    "!AP_AIRSPEED_AUAV_ENABLED",
    "!AP_AIRSPEED_DLVR_ENABLED",
    "!AP_AIRSPEED_DRONECAN_ENABLED",
    "AP_AIRSPEED_ENABLED",
    "!AP_AIRSPEED_MS4525_ENABLED",
    "!AP_AIRSPEED_MS5525_ENABLED",
    "!AP_AIRSPEED_MSP_ENABLED",
    "!AP_AIRSPEED_NMEA_ENABLED",
    "!AP_AIRSPEED_SDP3X_ENABLED",
    "!AP_AIS_ENABLED",
    "AP_AVOIDANCE_ENABLED",
    "!AP_BARO_BMP085_ENABLED",
    "AP_BARO_BMP280_ENABLED",
    "!AP_BARO_BMP388_ENABLED",
    "!AP_BARO_BMP581_ENABLED",
    "AP_BARO_DPS280_ENABLED",
    "!AP_BARO_DRONECAN_ENABLED",
    "!AP_BARO_EXTERNALAHRS_ENABLED",
    "!AP_BARO_FBM320_ENABLED",
    "!AP_BARO_KELLERLD_ENABLED",
    "!AP_BARO_LPS2XH_ENABLED",
    "AP_BARO_MS5607_ENABLED",
    "AP_BARO_MS5611_ENABLED",
    "!AP_BARO_MS5637_ENABLED",
    "!AP_BARO_MS5837_ENABLED",
    "AP_BARO_MSP_ENABLED",
    "!AP_BARO_PROBE_EXTERNAL_I2C_BUSES",
    "!AP_BARO_SPL06_ENABLED",
    "!AP_BARO_THST_COMP_ENABLED",
    "!HAL_BARO_WIND_COMP_ENABLED",
    "!AP_BATTERY_ESC_TELEM_OUTBOUND_ENABLED",
    "!AP_BATTERY_FUELFLOW_ENABLED",
    "!AP_BATTERY_FUELLEVEL_ANALOG_ENABLED",
    "!AP_BATTERY_FUELLEVEL_PWM_ENABLED",
    "!AP_BATTERY_INA2XX_ENABLED",
    "!AP_BATTERY_INA3221_ENABLED",
    "!AP_BATTERY_SMBUS_ENABLED",
    "AP_BATTERY_SUM_ENABLED",
    "AP_BATTERY_SYNTHETIC_CURRENT_ENABLED",
    "!AP_BATTERY_WATT_MAX_ENABLED",
    "!AP_BEACON_ENABLED",
    "AP_BOOTLOADER_FLASHING_ENABLED",
    "HAL_BUTTON_ENABLED",
    "AP_CAMERA_ENABLED",
    "!AP_CAMERA_INFO_FROM_SCRIPT_ENABLED",
    "!AP_CAMERA_MAVLINKCAMV2_ENABLED",
    "!AP_CAMERA_MAVLINK_ENABLED",
    "!AP_CAMERA_MOUNT_ENABLED",
    "AP_CAMERA_RELAY_ENABLED",
    "AP_CAMERA_RUNCAM_ENABLED",
    "!AP_CAMERA_SEND_FOV_STATUS_ENABLED",
    "!AP_CAMERA_SEND_THERMAL_RANGE_ENABLED",
    "AP_CAMERA_SERVO_ENABLED",
    "!AP_CAMERA_SOLOGIMBAL_ENABLED",
    "!AP_CAN_LOGGING_ENABLED",
    "!AP_CAN_SLCAN_ENABLED",
    "AP_COMPASS_AK09916_ENABLED",
    "!AP_COMPASS_AK8963_ENABLED",
    "AP_COMPASS_BMM150_ENABLED",
    "AP_COMPASS_BMM350_ENABLED",
    "AP_COMPASS_CALIBRATION_FIXED_YAW_ENABLED",
    "!AP_COMPASS_DRONECAN_ENABLED",
    "!AP_COMPASS_DRONECAN_HIRES_ENABLED",
    "!AP_COMPASS_EXTERNALAHRS_ENABLED",
    "AP_COMPASS_HMC5843_ENABLED",
    "AP_COMPASS_ICM20948_ENABLED",
    "!AP_COMPASS_IIS2MDC_ENABLED",
    "AP_COMPASS_IST8308_ENABLED",
    "AP_COMPASS_IST8310_ENABLED",
    "AP_COMPASS_LIS3MDL_ENABLED",
    "!AP_COMPASS_LSM303D_ENABLED",
    "!AP_COMPASS_LSM9DS1_ENABLED",
    "!AP_COMPASS_MAG3110_ENABLED",
    "AP_COMPASS_MMC3416_ENABLED",
    "!AP_COMPASS_MMC5XX3_ENABLED",
    "AP_COMPASS_MSP_ENABLED",
    "AP_COMPASS_QMC5883L_ENABLED",
    "!AP_COMPASS_QMC5883P_ENABLED",
    "AP_COMPASS_RM3100_ENABLED",
    "!AP_COPTER_ADVANCED_FAILSAFE_ENABLED",
    "AP_COPTER_AHRS_AUTO_TRIM_ENABLED",
    "!AP_CRASHDUMP_ENABLED",
    "!AP_CRSF_SCRIPTING_ENABLED",
    "HAL_CRSF_TELEM_ENABLED",
    "HAL_CRSF_TELEM_TEXT_SELECTION_ENABLED",
    "AP_CUSTOMROTATIONS_ENABLED",
    "!AP_DDS_ENABLED",
    "!HAL_DISPLAY_ENABLED",
    "!AP_DRONECAN_HIMARK_SERVO_SUPPORT",
    "!AP_DRONECAN_HOBBYWING_ESC_SUPPORT",
    "!AP_DRONECAN_SEND_GPS",
    "!AP_DRONECAN_SERIAL_ENABLED",
    "!AP_DRONECAN_VOLZ_FEEDBACK_ENABLED",
    "!AP_EFI_CURRAWONG_ECU_ENABLED",
    "!AP_EFI_DRONECAN_ENABLED",
    "!HAL_EFI_ENABLED",
    "!AP_EFI_MAV_ENABLED",
    "!AP_EFI_NWPWU_ENABLED",
    "!AP_EFI_SERIAL_HIRTH_ENABLED",
    "!AP_EFI_SERIAL_LUTAN_ENABLED",
    "!AP_EFI_SERIAL_MS_ENABLED",
    "!HAL_ENABLE_DRONECAN_DRIVERS",
    "!AP_EXTENDED_ESC_TELEM_ENABLED",
    "!AP_EXTERNAL_AHRS_ENABLED",
    "!AP_EXTERNAL_AHRS_INERTIALLABS_ENABLED",
    "!AP_EXTERNAL_AHRS_MICROSTRAIN5_ENABLED",
    "!AP_EXTERNAL_AHRS_MICROSTRAIN7_ENABLED",
    "!AP_EXTERNAL_AHRS_VECTORNAV_ENABLED",
    "AP_FENCE_ENABLED",
    "!AP_FETTEC_ONEWIRE_ENABLED",
    "AP_FILESYSTEM_FORMAT_ENABLED",
    "AP_FILESYSTEM_MISSION_ENABLED",
    "AP_FILESYSTEM_PARAM_ENABLED",
    "AP_FILESYSTEM_ROMFS_ENABLED",
    "AP_FILESYSTEM_SYS_ENABLED",
    "!AP_FILTER_ENABLED",
    "!AP_FOLLOW_ENABLED",
    "AP_FRSKY_D_TELEM_ENABLED",
    "AP_FRSKY_SPORT_PASSTHROUGH_ENABLED",
    "AP_FRSKY_SPORT_TELEM_ENABLED",
    "AP_FRSKY_TELEM_ENABLED",
    "!HAL_GENERATOR_ENABLED",
    "!AP_GENERATOR_IE_2400_ENABLED",
    "!AP_GENERATOR_IE_650_800_ENABLED",
    "!AP_GENERATOR_LOWEHEISER_ENABLED",
    "!AP_GENERATOR_RICHENPOWER_ENABLED",
    "AP_GHST_TELEM_ENABLED",
    "!AP_GPS_BLENDED_ENABLED",
    "!AP_GPS_ERB_ENABLED",
    "!AP_GPS_GSOF_ENABLED",
    "!AP_GPS_MAV_ENABLED",
    "AP_GPS_NMEA_ENABLED",
    "AP_GPS_NMEA_UNICORE_ENABLED",
    "!AP_GPS_NOVA_ENABLED",
    "!AP_GPS_SBF_ENABLED",
    "!AP_GPS_SBP2_ENABLED",
    "!AP_GPS_SBP_ENABLED",
    "!AP_GPS_SIRF_ENABLED",
    "AP_GPS_UBLOX_ENABLED",
    "!AP_GRIPPER_ENABLED",
    "!HAL_GYROFFT_ENABLED",
    "!HAL_HIGH_LATENCY2_ENABLED",
    "!HAL_HOTT_TELEM_ENABLED",
    "!AP_IBUS_TELEM_ENABLED",
    "!AP_ICENGINE_ENABLED",
    "AP_INERTIALSENSOR_BATCHSAMPLER_ENABLED",
    "AP_INERTIALSENSOR_FAST_SAMPLE_WINDOW_ENABLED",
    "AP_INERTIALSENSOR_HARMONICNOTCH_ENABLED",
    "!AP_INERTIALSENSOR_KILL_IMU_ENABLED",
    "!HAL_INS_TEMPERATURE_CAL_ENABLE",
    "!AP_KDECAN_ENABLED",
    "AP_LANDINGGEAR_ENABLED",
    "!HAL_LANDING_DEEPSTALL_ENABLED",
    "HAL_LOGGING_ENABLED",
    "!AP_LTM_TELEM_ENABLED",
    "!AP_MAVLINK_AUTOPILOT_VERSION_REQUEST_ENABLED",
    "AP_MAVLINK_FTP_ENABLED",
    "AP_MAVLINK_MAV_CMD_REQUEST_AUTOPILOT_CAPABILITIES_ENABLED",
    "!AP_MAVLINK_MAV_CMD_SET_HAGL_ENABLED",
    "AP_MAVLINK_MSG_DEVICE_OP_ENABLED",
    "!AP_MAVLINK_MSG_FLIGHT_INFORMATION_ENABLED",
    "AP_MAVLINK_MSG_MISSION_REQUEST_ENABLED",
    "AP_MAVLINK_MSG_RANGEFINDER_SENDING_ENABLED",
    "AP_MAVLINK_MSG_RC_CHANNELS_RAW_ENABLED",
    "!AP_MAVLINK_MSG_RELAY_STATUS_ENABLED",
    "AP_MAVLINK_MSG_SERIAL_CONTROL_ENABLED",
    "!AP_MAVLINK_MSG_VIDEO_STREAM_INFORMATION_ENABLED",
    "!AP_MAVLINK_RALLY_POINT_PROTOCOL_ENABLED",
    "AP_MAVLINK_SERVO_RELAY_ENABLED",
    "AP_MAVLINK_SIGNING_ENABLED",
    "!AP_MISSION_NAV_PAYLOAD_PLACE_ENABLED",
    "!AP_MOTORS_FRAME_DECA_ENABLED",
    "!AP_MOTORS_FRAME_DODECAHEXA_ENABLED",
    "AP_MOTORS_FRAME_HEXA_ENABLED",
    "!AP_MOTORS_FRAME_OCTAQUAD_ENABLED",
    "AP_MOTORS_FRAME_OCTA_ENABLED",
    "AP_MOTORS_FRAME_QUAD_ENABLED",
    "!AP_MOTORS_FRAME_Y6_ENABLED",
    "AP_MOTORS_TRI_ENABLED",
    "!HAL_MOUNT_ALEXMOS_ENABLED",
    "!HAL_MOUNT_CADDX_ENABLED",
    "!HAL_MOUNT_ENABLED",
    "!HAL_MOUNT_GREMSY_ENABLED",
    "!HAL_MOUNT_SERVO_ENABLED",
    "!HAL_MOUNT_SIYI_ENABLED",
    "!HAL_MOUNT_STORM32MAVLINK_ENABLED",
    "!HAL_MOUNT_STORM32SERIAL_ENABLED",
    "!HAL_MOUNT_TOPOTEK_ENABLED",
    "!HAL_MOUNT_VIEWPRO_ENABLED",
    "!HAL_MOUNT_XACTI_ENABLED",
    "!HAL_MOUNT_XFROBOT_ENABLED",
    "HAL_MSP_ENABLED",
    "HAL_MSP_GPS_ENABLED",
    "AP_MSP_INAV_FONTS_ENABLED",
    "!HAL_MSP_OPTICALFLOW_ENABLED",
    "!HAL_MSP_RANGEFINDER_ENABLED",
    "!HAL_MSP_SENSORS_ENABLED",
    "!HAL_NAVEKF2_AVAILABLE",
    "HAL_NAVEKF3_AVAILABLE",
    "!AP_NETWORKING_BACKEND_PPP",
    "!AP_NETWORKING_CAN_MCAST_ENABLED",
    "!AP_NETWORKING_CAPTURE_ENABLED",
    "!AP_NETWORKING_ENABLED",
    "!HAL_NMEA_OUTPUT_ENABLED",
    "AP_NOTIFY_MAVLINK_LED_CONTROL_SUPPORT_ENABLED",
    "AP_NOTIFY_MAVLINK_PLAY_TUNE_SUPPORT_ENABLED",
    "!AP_NOTIFY_NCP5623_ENABLED",
    "AP_NOTIFY_NEOPIXEL_ENABLED",
    "AP_NOTIFY_PROFILED_ENABLED",
    "!AP_NOTIFY_PROFILED_SPI_ENABLED",
    "AP_NOTIFY_TONEALARM_ENABLED",
    "!AP_OAPATHPLANNER_ENABLED",
    "!AP_OPENDRONEID_ENABLED",
    "!AP_OPTICALFLOW_CXOF_ENABLED",
    "!AP_OPTICALFLOW_ENABLED",
    "!AP_OPTICALFLOW_HEREFLOW_ENABLED",
    "!AP_OPTICALFLOW_MAV_ENABLED",
    "!AP_OPTICALFLOW_ONBOARD_ENABLED",
    "!AP_OPTICALFLOW_PIXART_ENABLED",
    "!AP_OPTICALFLOW_PX4FLOW_ENABLED",
    "!AP_OPTICALFLOW_UPFLOW_ENABLED",
    "!AP_OSD_LINK_STATS_EXTENSIONS_ENABLED",
    "HAL_OSD_SIDEBAR_ENABLE",
    "HAL_PARACHUTE_ENABLED",
    "!AP_PERIPH_ADSB_ENABLED",
    "!AP_PERIPH_AIRSPEED_ENABLED",
    "!AP_PERIPH_BARO_ENABLED",
    "!AP_PERIPH_BATTERY_BALANCE_ENABLED",
    "!AP_PERIPH_BATTERY_ENABLED",
    "!AP_PERIPH_BATTERY_TAG_ENABLED",
    "!AP_PERIPH_DEVICE_TEMPERATURE_ENABLED",
    "!AP_PERIPH_EFI_ENABLED",
    "!AP_PERIPH_GPS_ENABLED",
    "!AP_PERIPH_IMU_ENABLED",
    "!AP_PERIPH_MAG_ENABLED",
    "!AP_PERIPH_MSP_ENABLED",
    "!AP_PERIPH_NOTIFY_ENABLED",
    "!AP_PERIPH_PROXIMITY_ENABLED",
    "!AP_PERIPH_RANGEFINDER_ENABLED",
    "!AP_PERIPH_RCIN_ENABLED",
    "!AP_PERIPH_RC_OUT_ENABLED",
    "!AP_PERIPH_RELAY_ENABLED",
    "!AP_PERIPH_RPM_ENABLED",
    "!AP_PERIPH_SERIAL_OPTIONS_ENABLED",
    "!HAL_PERIPH_SUPPORT_LONG_CAN_PRINTF",
    "!HAL_PICCOLO_CAN_ENABLE",
    "!AP_PLANE_BLACKBOX_LOGGING",
    "!AP_PLANE_GLIDER_PULLUP_ENABLED",
    "!AP_PLANE_OFFBOARD_GUIDED_SLEW_ENABLED",
    "!AP_PLANE_SYSTEMID_ENABLED",
    "!HAL_PLUSCODE_ENABLE",
    "!AP_PROXIMITY_CYGBOT_ENABLED",
    "!AP_PROXIMITY_DRONECAN_ENABLED",
    "!HAL_PROXIMITY_ENABLED",
    "!AP_PROXIMITY_HEXSOONRADAR_ENABLED",
    "!AP_PROXIMITY_LIGHTWARE_SF40C_ENABLED",
    "!AP_PROXIMITY_LIGHTWARE_SF45B_ENABLED",
    "!AP_PROXIMITY_MAV_ENABLED",
    "!AP_PROXIMITY_MR72_ENABLED",
    "!AP_PROXIMITY_RANGEFINDER_ENABLED",
    "!AP_PROXIMITY_RPLIDARA2_ENABLED",
    "!AP_PROXIMITY_TERARANGERTOWEREVO_ENABLED",
    "!AP_PROXIMITY_TERARANGERTOWER_ENABLED",
    "!HAL_QUADPLANE_ENABLED",
    "!AP_QUICKTUNE_ENABLED",
    "HAL_RALLY_ENABLED",
    "!AP_RANGEFINDER_ANALOG_ENABLED",
    "!AP_RANGEFINDER_BENEWAKE_CAN_ENABLED",
    "AP_RANGEFINDER_BENEWAKE_TF02_ENABLED",
    "AP_RANGEFINDER_BENEWAKE_TF03_ENABLED",
    "AP_RANGEFINDER_BENEWAKE_TFMINIPLUS_ENABLED",
    "AP_RANGEFINDER_BENEWAKE_TFMINI_ENABLED",
    "!AP_RANGEFINDER_BLPING_ENABLED",
    "!AP_RANGEFINDER_DRONECAN_ENABLED",
    "AP_RANGEFINDER_ENABLED",
    "!AP_RANGEFINDER_GYUS42V2_ENABLED",
    "!AP_RANGEFINDER_HC_SR04_ENABLED",
    "!AP_RANGEFINDER_HEXSOONRADAR_ENABLED",
    "!AP_RANGEFINDER_JRE_SERIAL_ENABLED",
    "!AP_RANGEFINDER_LANBAO_ENABLED",
    "!AP_RANGEFINDER_LEDDARONE_ENABLED",
    "!AP_RANGEFINDER_LEDDARVU8_ENABLED",
    "!AP_RANGEFINDER_LIGHTWARE_SERIAL_ENABLED",
    "!AP_RANGEFINDER_LUA_ENABLED",
    "!AP_RANGEFINDER_LWI2C_ENABLED",
    "!AP_RANGEFINDER_MAVLINK_ENABLED",
    "!AP_RANGEFINDER_MAXBOTIX_SERIAL_ENABLED",
    "!AP_RANGEFINDER_MAXSONARI2CXL_ENABLED",
    "!AP_RANGEFINDER_NMEA_ENABLED",
    "!AP_RANGEFINDER_NOOPLOOP_ENABLED",
    "!AP_RANGEFINDER_NRA24_CAN_ENABLED",
    "!AP_RANGEFINDER_PULSEDLIGHTLRF_ENABLED",
    "!AP_RANGEFINDER_PWM_ENABLED",
    "!AP_RANGEFINDER_RDS02UF_ENABLED",
    "!AP_RANGEFINDER_TERARANGER_SERIAL_ENABLED",
    "!AP_RANGEFINDER_TOFSENSEF_I2C_ENABLED",
    "!AP_RANGEFINDER_TOFSENSEP_CAN_ENABLED",
    "!AP_RANGEFINDER_TRI2C_ENABLED",
    "!AP_RANGEFINDER_USD1_CAN_ENABLED",
    "!AP_RANGEFINDER_USD1_SERIAL_ENABLED",
    "!AP_RANGEFINDER_VL53L0X_ENABLED",
    "!AP_RANGEFINDER_VL53L1X_ENABLED",
    "!AP_RANGEFINDER_WASP_ENABLED",
    "AP_RCPROTOCOL_CRSF_ENABLED",
    "AP_RCPROTOCOL_ENABLED",
    "AP_RCPROTOCOL_GHST_ENABLED",
    "AP_RCPROTOCOL_IBUS_ENABLED",
    "!AP_RCPROTOCOL_MAVLINK_RADIO_ENABLED",
    "AP_RCPROTOCOL_PPMSUM_ENABLED",
    "AP_RCPROTOCOL_SBUS_ENABLED",
    "AP_RCPROTOCOL_SRXL2_ENABLED",
    "AP_RCPROTOCOL_SRXL_ENABLED",
    "AP_RCPROTOCOL_ST24_ENABLED",
    "AP_RCPROTOCOL_SUMD_ENABLED",
    "!AP_RC_CHANNEL_AUX_FUNCTION_STRINGS_ENABLED",
    "AP_RC_TRANSMITTER_TUNING_ENABLED",
    "AP_RELAY_ENABLED",
    "!AP_ROBOTISSERVO_ENABLED",
    "!AP_ROVER_ADVANCED_FAILSAFE_ENABLED",
    "!AP_ROVER_AUTO_ARM_ONCE_ENABLED",
    "!AP_RPM_DRONECAN_ENABLED",
    "!AP_RPM_EFI_ENABLED",
    "AP_RPM_ENABLED",
    "AP_RPM_ESC_TELEM_ENABLED",
    "!AP_RPM_GENERATOR_ENABLED",
    "AP_RPM_HARMONICNOTCH_ENABLED",
    "AP_RPM_PIN_ENABLED",
    "AP_RSSI_ENABLED",
    "!AP_SBUSOUTPUT_ENABLED",
    "!AP_SCRIPTING_ENABLED",
    "!AP_SCRIPTING_SERIALDEVICE_ENABLED",
    "!AP_SDCARD_STORAGE_ENABLED",
    "!AP_SERIALMANAGER_IMUOUT_ENABLED",
    "!AP_SERIALMANAGER_REGISTER_ENABLED",
    "AP_SERVORELAYEVENTS_ENABLED",
    "!AP_SERVO_TELEM_ENABLED",
    "AP_SMARTAUDIO_ENABLED",
    "!HAL_SOARING_ENABLED",
    "!HAL_SOLO_GIMBAL_ENABLED",
    "HAL_SPEKTRUM_TELEM_ENABLED",
    "!HAL_SPRAYER_ENABLED",
    "AP_TEMPCALIBRATION_ENABLED",
    "!AP_TEMPERATURE_SENSOR_ENABLED",
    "!AP_TEMPERATURE_SENSOR_MCP9600_ENABLED",
    "!AP_TEMPERATURE_SENSOR_MLX90614_ENABLED",
    "!AP_TEMPERATURE_SENSOR_SHT3X_ENABLED",
    "!AP_TEMPERATURE_SENSOR_TSYS01_ENABLED",
    "!AP_TEMPERATURE_SENSOR_TSYS03_ENABLED",
    "!HAL_TORQEEDO_ENABLED",
    "AP_TRAMP_ENABLED",
    "!AP_TUNING_ENABLED",
    "AP_VIDEOTX_ENABLED",
    "!HAL_VISUALODOM_ENABLED",
    "!AP_VOLZ_ENABLED",
    "!AP_WINCH_DAIWA_ENABLED",
    "!AP_WINCH_ENABLED",
    "!AP_WINCH_PWM_ENABLED",
    "HAL_WITH_FRSKY_TELEM_BIDIRECTIONAL",
    "HAL_WITH_MSP_DISPLAYPORT",
    "COMPASS_CAL_ENABLED",
    "COMPASS_LEARN_ENABLED",
    "!EK3_FEATURE_DRAG_FUSION",
    "!EK3_FEATURE_EXTERNAL_NAV",
    "!EK3_FEATURE_OPTFLOW_FUSION",
    "!EK3_FEATURE_OPTFLOW_SRTM",
    "!FORCE_APJ_DEFAULT_PARAMETERS",
    "!GPS_MOVING_BASELINE",
    "!MODE_AUTOLAND_ENABLED",
    "MODE_BRAKE_ENABLED",
    "MODE_FLIP_ENABLED",
    "!MODE_FLOWHOLD_ENABLED",
    "!MODE_FOLLOW_ENABLED",
    "!MODE_GUIDED_NOGPS_ENABLED",
    "!MODE_SPORT_ENABLED",
    "!MODE_SYSTEMID_ENABLED",
    "MODE_TURTLE_ENABLED",
    "!MODE_ZIGZAG_ENABLED",
    "OSD_ENABLED",
    "OSD_PARAM_ENABLED",
    "!QAUTOTUNE_ENABLED"
]

let versions904 = [
    { id: "ardupilot/refs/heads/master", title: "4.7.0" },
    { id: "ardupilot/4e230466438030421c3983f3c4b053ee3227d8e2", title: "4.7.0 Dev" }
]

let vehicles904 = ["AP_Periph","Blimp","Copter","Heli","Plane","Rover","Sub","Tracker"]

window.request094 = `vehicle=Copter&version=${versions904[0]}&board=3DRControlZeroG&BARO_WIND_COMP=1&EKF3=1&AHRS_EXT=1&EKF3_EXTNAV=1&InertialLabs=1&MicroStrain5=1&MicroStrain7=1&EKF3_OPTFLOW=1&AHRS_EXT_VECTORNAV=1&VISUALODOM=1&EKF3_WINDEST=1&FETTecOneWire=1&HimarkServo=1&HobbywingESC=1&RobotisServo=1&SBUS+Output=1&Volz=1&KDECAN=1&Analog=1&ASP5033=1&DLVR=1&DRONECAN_ASPD=1&MS4525=1&MS5525=1&MSP_AIRSPEED=1&SDP3X=1&BARO_TEMPCAL=1&BMP085=1&BMP280=1&BMP388=1&BMP581=1&DPS280=1&DRONECAN_BARO=1&EXTERNALAHRS=1&FBM320=1&LPS2XH=1&MS56XX=1&MSP_BARO=1&BARO_PROBEXT=1&SPL06=1&BATTERY_FUELLEVEL_ANALOG=1&BATTERY_FUELFLOW=1&BATTERY_INA2XX=1&BATTERY_FUELLEVEL_PWM=1&BATTERY_SMBUS=1&BATTERY_SYNTHETIC_CURRENT=1&BATTERY_SUM=1&CAN+Logging=1&DroneCAN=1&Camera_Info_From_Script=1&Camera=1&Camera_Mount=1&Camera_ThermalRange=1&Camera_MAVLink=1&Camera_MAVLinkCamV2=1&Camera_Relay=1&RUNCAM=1&Camera_Servo=1&AK09916=1&ICM20948=1&BMM150=1&BMM350=1&DRONECAN_COMPASS=1&EXTERNALAHRS_COMPASS=1&FixedYawCal=1&HMC5843=1&CompassLearn=1&IST8308=1&IST8310=1&LIS3MDL=1&MMC3416=1&QMC5883L=1&QMC5883P=1&RM3100=1&AC_PAYLOAD_PLACE_ENABLED=1&MODE_BRAKE=1&MODE_FLIP=1&MODE_FLOWHOLD=1&MODE_FOLLOW=1&MODE_GUIDED_NOGPS=1&MODE_SYSTEMID=1&MODE_TURTLE=1&MODE_ZIGZAG=1&KILL_IMU=1&CRASHCATCHER=1&ESC_EXTENDED_TELM=1&PICCOLOCAN=1&FILESYSTEM_MISSION=1&FILESYSTEM_PARAM=1&FILESYSTEM_ROMFS=1&FILESYSTEM_SYS=1&ERB=1&GPS_Blending=1&GSOF=1&MAV=1&NMEA_GPS=1&NMEA_UNICORE=1&NOVA=1&SBF=1&SBP=1&SBP2=1&DroneCAN_GPS_Out=1&SIRF=1&UBLOX=1&GENERATOR=1&GENERATOR_IE2400=1&GENERATOR_IE650=1&GENERATOR_RICHENPOWER=1&ALEXMOS=1&CADDX=1&MOUNT=1&GREMSY=1&SERVO=1&SIYI=1&STORM32_MAVLINK=1&STORM32_SERIAL=1&TOPOTEK=1&VIEWPRO=1&XACTI=1&EFI_CURRAWONGECU=1&EFI_DRONECAN=1&EFI=1&EFI_HIRTH=1&EFI_Lutan=1&EFI_MAV=1&EFI_MegaSquirt=1&EFI_NMPWU=1&BatchSampler=1&TEMPCAL=1&HarmonicNotches=1&ADSB=1&AIS=1&ADSB_SAGETECH=1&ADSB_UAVIONIX=1&ADSB_UAVIONX_UCP=1&MAV_DEVICE_OP=1&HIGHLAT2=1&AP_MAVLINK_FTP_ENABLED=1&VIDEO_STREAM_INFORMATION=1&MAVLINK_MSG_MISSION_REQUEST=1&FENCEPOINT_PROTOCOL=1&RALLYPOINT_PROTOCOL=1&MAVLINK_MSG_RC_CHANNELS_RAW=1&MAV_MSG_SERIAL_CONTROL=1&MAV_SERVO_RELAY=1&MSP_COMPASS=1&MSP_DISPLAYPORT=1&MSP_GPS=1&MSP_OPTICALFLOW=1&MSP_RANGEFINDER=1&MSP=1&MISSION_NAV_PAYLOAD_PLACE=1&DISPLAY=1&LED_CONTROL=1&PLAY_TUNE=1&NOTIFY_NCP5623=1&NOTIFY_NEOPIXEL=1&NOTIFY_PROFILED=1&TONEALARM=1&OSD=1&OSD_PARAM=1&PLUSCODE=1&OSD_SIDEBARS=1&COMPASS_CAL=1&BOOTLOADER_FLASHING=1&Buttons=1&CUSTOM_ROTATIONS=1&DRONECAN_SERIAL=1&SDCARD_FORMATTING=1&GyroFFT=1&Logging=1&SCRIPTING=1&SCRIPTING_SERIALDEVICE=1&NMEA_OUTPUT=1&SERIALDEVICE_REGISTER=1&SLCAN=1&SDCARD_MISSION=1&WINCH_DAIWA=1&GRIPPER=1&LANDING_GEAR=1&WINCH_PWM=1&RELAY=1&SERVORELAY_EVENTS=1&SPRAYER=1&WINCH=1&PrecLand+-+Companion=1&PrecLand+-+IRLock=1&PrecLand=1&PROXIMITY_CYGBOT=1&PROXIMITY_DRONECAN=1&PROXIMITY_HEXSOONRADAR_ENABLED=1&PROXIMITY_LIGHTWARE_SF40C=1&PROXIMITY_LIGHTWARE_SF45B=1&PROXIMITY_MAV=1&PROXIMITY_MR72_ENABLED=1&PROXIMITY=1&PROXIMITY_RPLIDARA2=1&PROXIMITY_TERRARANGERTOWEREVO=1&PROXIMITY_TERRARANGERTOWER=1&PROXIMITY_RANGEFINDER=1&RC_CRSF=1&RC_GHST=1&RC_IBUS=1&RC_MAVLINK_RADIO=1&RC_PPMSUM=1&RC_SBUS=1&RC_Protocol=1&RC_SRXL=1&RC_SRXL2=1&RC_ST24=1&RC_SUMD=1&RSSI=1&RANGEFINDER_ANALOG=1&RANGEFINDER_BENEWAKE_CAN=1&RANGEFINDER_BENEWAKE_TF03=1&RFND_BENEWAKE_TFMINI=1&RFND_BENEWAKE_TFMINIPLUS=1&RANGEFINDER_BENEWAKE_TF02=1&RANGEFINDER_BLPING=1&RANGEFINDER_DRONECAN=1&RANGEFINDER_GYUS42V2=1&RANGEFINDER_HC_SR04=1&RANGEFINDER_JRE_SERIAL=1&RANGEFINDER_LANBAO=1&RANGEFINDER_LEDDARONE=1&RANGEFINDER_LEDDARVU8=1&RANGEFINDER_LWI2C=1&RANGEFINDER_LIGHTWARE_SERIAL=1&RANGEFINDER_LUA=1&RANGEFINDER_MAVLINK=1&RANGEFINDER_MAXBOTIX_SERIAL=1&RANGEFINDER_MAXSONARI2CXL=1&RANGEFINDER_NMEA=1&RANGEFINDER_NOOPLOOP=1&RANGEFINDER_NRA24_CAN=1&RANGEFINDER_PULSEDLIGHTLRF=1&RANGEFINDER_PWM=1&RANGEFINDER_RDS02UF=1&RANGEFINDER_TR_SERIAL=1&RANGEFINDER_TRI2C=1&RANGEFINDER_TOFSF_I2C=1&RANGEFINDER_TOFSP_CAN=1&RANGEFINDER_USD1_CAN=1&RANGEFINDER_USD1_SERIAL=1&RANGEFINDER_VL53L0X=1&RANGEFINDER_VL53L1X=1&RANGEFINDER_WASP=1&RANGEFINDER=1&FENCE=1&AC_AVOID=1&AC_OAPATHPLANNER=1&PARACHUTE=1&RALLY=1&AIRSPEED=1&BEACON=1&RPM_DRONECAN=1&RPM_GENERATOR=1&GPS_MOVING_BASELINE=1&OPTICALFLOW=1&OPTICALFLOW_CXOF=1&OPTICALFLOW_HEREFLOW=1&OPTICALFLOW_MAV=1&OPTICALFLOW_PIXART=1&OPTICALFLOW_PX4FLOW=1&OPTICALFLOW_UPFLOW=1&RPM_EFI=1&RPM_ESC_TELEM=1&RPM_HARMONIC_NOTCH=1&RPM_PIN=1&RPM=1&TEMP=1&AUX_FUNCTION_STRINGS=1&Bidirectional+FrSky+Telemetry=1&CRSF=1&CRSFText=1&FrSky=1&FrSky+D=1&FrSky+SPort+PassThrough=1&FrSky+SPort=1&GHST=1&SPEKTRUM=1&DECA=1&DODECAHEXA=1&HEXA=1&OCTA=1&OCTAQUAD=1&QUAD=1&Y6=1&TRAMP=1&SMARTAUDIO=1&VIDEO_TX=1`

const Features = (() => {
    let features = {};
    let defines_dictionary = {};
    let labels_dictionary = {};
    let category_dictionary = {};
    let selected_options = 0;

    function resetDictionaries() {
        // clear old dictionaries
        defines_dictionary = {};
        labels_dictionary = {};
        category_dictionary = {};

        features.forEach((category) => {
            category_dictionary[category.name] = category;
            category['options'].forEach((option) => {
                defines_dictionary[option.define] = labels_dictionary[option.label] = option;
            });
        });
    }

    function store_category_in_options() {
        features.forEach((category) => {
            category['options'].forEach((option) => {
                option.category_name = category.name;
            });
        });
    }

    function updateRequiredFor() {
        features.forEach((category) => {
            category['options'].forEach((option) => {
                if (option.dependency != null) {
                    option.dependency.split(',').forEach((dependency) => {
                        let dep = getOptionByLabel(dependency);
                        if (dep.requiredFor == undefined) {
                            dep.requiredFor = [];
                        }
                        dep.requiredFor.push(option.label);
                    });
                }
            });
        });
    }

    function reset(new_features) {
        features = new_features;
        resetDictionaries();
        updateRequiredFor();
        store_category_in_options();
    }

    function getOptionByDefine(define) {
        return defines_dictionary[define];
    }

    function getOptionByLabel(label) {
        return labels_dictionary[label];
    }

    function getCategoryByName(category_name) {
        return category_dictionary[category_name];
    }

    function getCategoryIdByName(category_name) {
        return 'category_'+category_name.split(" ").join("_");
    }

    function featureIsDisabledByDefault(feature_label) {
        return getOptionByLabel(feature_label).default == 0;
    }

    function featureisEnabledByDefault(feature_label) {
        return !featureIsDisabledByDefault(feature_label);
    }

    function updateDefaults(defines_array) {
        // updates default on the basis of define array passed
        // the define array consists define in format, EXAMPLE_DEFINE or !EXAMPLE_DEFINE
        // we update the defaults in features object by processing those defines
        for (let i=0; i<defines_array.length; i++) {
            let select_opt = (defines_array[i][0] != '!');
            let sanitised_define = (select_opt ? defines_array[i] : defines_array[i].substring(1)); // this removes the leading '!' from define if it contatins
            if (getOptionByDefine(sanitised_define)) {
                getOptionByDefine(sanitised_define).default = select_opt ? 1 : 0;
            }
        }
    }

    function enableDependenciesForFeature(feature_label) {
        let feature = getOptionByLabel(feature_label);

        if (feature.dependency == null) {
            return;
        }

        let children = feature.dependency.split(',');
        children.forEach((child) => {
            const check = true;
            checkUncheckOptionByLabel(child, check);
        });
    }

    function handleOptionStateChange(feature_label, triggered_by_ui) {
        if (document.getElementById(feature_label).checked) {
            selected_options += 1;
            enableDependenciesForFeature(feature_label);
        } else {
            selected_options -= 1;
            if (triggered_by_ui) {
                askToDisableDependentsForFeature(feature_label);
            } else {
                disabledDependentsForFeature(feature_label);
            }
        }

        updateCategoryCheckboxState(getOptionByLabel(feature_label).category_name);
        updateGlobalCheckboxState();
    }

    function askToDisableDependentsForFeature(feature_label) {
        let enabled_dependent_features = getEnabledDependentFeaturesFor(feature_label);
        
        if (enabled_dependent_features.length <= 0) {
            return;
        }

        document.getElementById('modalBody').innerHTML = "The feature(s) <strong>"+enabled_dependent_features.join(", ")+"</strong> is/are dependant on <strong>"+feature_label+"</strong>" +
                                                         " and hence will be disabled too.<br><strong>Do you want to continue?</strong>";
        document.getElementById('modalDisableButton').onclick = () => { disabledDependentsForFeature(feature_label); };
        document.getElementById('modalCancelButton').onclick = document.getElementById('modalCloseButton').onclick = () => {
            const check = true; 
            checkUncheckOptionByLabel(feature_label, check);
        };
        var confirmationModal = bootstrap.Modal.getOrCreateInstance(document.getElementById('dependencyCheckModal'));
        confirmationModal.show();
    }

    function disabledDependentsForFeature(feature_label) {
        let feature = getOptionByLabel(feature_label);

        if (feature.requiredFor == undefined) {
            return;
        }

        let dependents = feature.requiredFor;
        dependents.forEach((dependent) => {
            const check = false;
            checkUncheckOptionByLabel(dependent, false);
        });
    }

    function updateCategoryCheckboxState(category_name) {
        let category = getCategoryByName(category_name);

        if (category == undefined) {
            console.log("Could not find category by given name");
        }

        let checked_options_count = 0;

        category.options.forEach((option) => {
            let element = document.getElementById(option.label);

            if (element && element.checked) {
                checked_options_count += 1;
            }
        });

        let category_checkbox_element = document.getElementById(getCategoryIdByName(category_name));
        if (category_checkbox_element == undefined) {
            console.log("Could not find element for given category");
        }   

        let indeterminate_state = false;
        switch(checked_options_count) {
            case 0:
                category_checkbox_element.checked = false;
                break;
            case category.options.length:
                category_checkbox_element.checked = true;
                break;
            default:
                indeterminate_state = true;
                break;
        }

        category_checkbox_element.indeterminate = indeterminate_state;
    }

    function updateGlobalCheckboxState() {
        const total_options = Object.keys(defines_dictionary).length;
        let global_checkbox = document.getElementById("check-uncheck-all");

        let indeterminate_state = false;
        switch (selected_options) {
            case 0:
                global_checkbox.checked = false;
                break
            case total_options:
                global_checkbox.checked = true;
                break;
            default:
                indeterminate_state = true;
                break;
        }

        global_checkbox.indeterminate = indeterminate_state;
    }

    function getEnabledDependentFeaturesHelper(feature_label,  visited, dependent_features) {
        if (visited[feature_label] != undefined || document.getElementById(feature_label).checked == false) {
            return;
        }

        visited[feature_label] = true;
        dependent_features.push(feature_label);

        let feature = getOptionByLabel(feature_label);
        if (feature.requiredFor == null) {
            return;
        }

        feature.requiredFor.forEach((dependent_feature) => {
            getEnabledDependentFeaturesHelper(dependent_feature, visited, dependent_features);
        });
    }

    function getEnabledDependentFeaturesFor(feature_label) {
        let dependent_features = [];
        let visited = {};

        if (getOptionByLabel(feature_label).requiredFor) {
            getOptionByLabel(feature_label).requiredFor.forEach((dependent_feature) => {
                getEnabledDependentFeaturesHelper(dependent_feature, visited, dependent_features);
            });
        }

        return dependent_features;
    }

    function applyDefaults() {
        features.forEach(category => {
            category['options'].forEach(option => {
                const check = featureisEnabledByDefault(option.label);
                checkUncheckOptionByLabel(option.label, check);
            });
        });
    }

    function checkUncheckOptionByLabel(label, check) {
        let element = document.getElementById(label);
        if (element == undefined || element.checked == check) {
            return;
        }
        element.checked = check;
        const triggered_by_ui = false;
        handleOptionStateChange(label, triggered_by_ui);
    }

    function checkUncheckAll(check) {
        features.forEach(category => { 
            checkUncheckCategory(category.name, check);
        });
    }

    function checkUncheckCategory(category_name, check) {
        getCategoryByName(category_name).options.forEach(option => {
            checkUncheckOptionByLabel(option.label, check);
        });
    }

    return {reset, handleOptionStateChange, getCategoryIdByName, updateDefaults, applyDefaults, checkUncheckAll, checkUncheckCategory};
})();

var init_categories_expanded = false;

var pending_update_calls = 0;   // to keep track of unresolved Promises

function init() {
    fetchVehicles();
}

// enables or disables the elements with ids passed as an array
// if enable is true, the elements are enabled and vice-versa
function enableDisableElementsById(ids, enable) {
    for (let i=0; i<ids.length; i++) {
        let element = document.getElementById(ids[i]);
        if (element) {
            element.disabled = (!enable);
        }
    }
}

// sets a spinner inside the division with given id
// also sets a custom message inside the division
// this indicates that an ajax call related to that element is in progress
function setSpinnerToDiv(id, message) {
    let element = document.getElementById(id);
    if (element) {
        element.innerHTML = '<div class="container-fluid d-flex align-content-between">' +
                                '<strong>'+message+'</strong>' +
                                '<div class="spinner-border ms-auto" role="status" aria-hidden="true"></div>' +
                            '</div>';
    }
}

function fetchVehicles() {
    // following elemets will be blocked (disabled) when we make the request
    let elements_to_block = ['vehicle', 'version', 'board', 'submit', 'reset_def', 'exp_col_button'];
    enableDisableElementsById(elements_to_block, false);
    let request_url = '/get_vehicles';
    setSpinnerToDiv('vehicle_list', 'Fetching vehicles...');
    pending_update_calls += 1;

    let all_vehicles = vehicles904;
    let new_vehicle = all_vehicles.find(vehicle => vehicle === "Copter") ? "Copter": all_vehicles[0];
    updateVehicles(all_vehicles, new_vehicle);

    enableDisableElementsById(elements_to_block, true);
    pending_update_calls -= 1;
    fetchAndUpdateDefaults();

    // sendAjaxRequestForJsonResponse(request_url)
    //     .then((json_response) => {
    //         let all_vehicles = json_response;
    //         let new_vehicle = all_vehicles.find(vehicle => vehicle === "Copter") ? "Copter": all_vehicles[0];
    //         updateVehicles(all_vehicles, new_vehicle);
    //     })
    //     .catch((message) => {
    //         console.log("Vehicle update failed. "+message);
    //     })
    //     .finally(() => {
    //         enableDisableElementsById(elements_to_block, true);
    //         pending_update_calls -= 1;
    //         fetchAndUpdateDefaults();
    //     });
}

function updateVehicles(all_vehicles, new_vehicle) {
    let vehicle_element = document.getElementById('vehicle');
    let old_vehicle = vehicle_element ? vehicle_element.value : '';
    fillVehicles(all_vehicles, new_vehicle);
    if (old_vehicle != new_vehicle) {
        onVehicleChange(new_vehicle);
    }
}

function onVehicleChange(new_vehicle) {
    // following elemets will be blocked (disabled) when we make the request
    let elements_to_block = ['vehicle', 'version', 'board', 'submit', 'reset_def', 'exp_col_button'];
    enableDisableElementsById(elements_to_block, false);
    let request_url = '/get_versions/'+new_vehicle;
    setSpinnerToDiv('version_list', 'Fetching versions...');
    pending_update_calls += 1;

    

    // let all_versions = json_response;
    let all_versions = versions904;
    all_versions = sortVersions(all_versions);
    const new_version = all_versions[0].id;
    updateVersions(all_versions, new_version);
    enableDisableElementsById(elements_to_block, true);
    pending_update_calls -= 1;
    fetchAndUpdateDefaults();

    // sendAjaxRequestForJsonResponse(request_url)
    //     .then((json_response) => {
    //         let all_versions = json_response;
    //         all_versions = sortVersions(all_versions);
    //         const new_version = all_versions[0].id;
    //         updateVersions(all_versions, new_version);
    //     })
    //     .catch((message) => {
    //         console.log("Version update failed. "+message);
    //     })
    //     .finally(() => {
    //         enableDisableElementsById(elements_to_block, true);
    //         pending_update_calls -= 1;
    //         fetchAndUpdateDefaults();
    //     });
}

function updateVersions(all_versions, new_version) {
    console.log('VERSIONS ' + JSON.stringify(all_versions) + " __ " + new_version)

    let version_element = document.getElementById('version');
    let old_version = version_element ? version_element.value : '';
    fillVersions(all_versions, new_version);
    if (old_version != new_version) {
        onVersionChange(new_version);
    }
}

function onVersionChange(new_version) {
    // following elemets will be blocked (disabled) when we make the request
    let elements_to_block = ['vehicle', 'version', 'board', 'submit', 'reset_def', 'exp_col_button'];
    enableDisableElementsById(elements_to_block, false);
    let vehicle = document.getElementById("vehicle").value;
    let arr = new_version.split("/");
    let remote = arr.shift();
    let commit_ref = arr.join("/");
    commit_ref = btoa(commit_ref).replace(/\//g, "_").replace(/\+/g, "-"); // url-safe base64 encoding
    let request_url = `/boards_and_features/${vehicle}/${remote}/${commit_ref}`;

    // create a temporary container to set spinner inside it
    let temp_container = document.createElement('div');
    temp_container.id = "temp_container";
    temp_container.setAttribute('class', 'container-fluid w-25 mt-3');
    let features_list_element = document.getElementById('build_options');   // append the temp container to the main features_list container
    features_list_element.innerHTML = "";
    features_list_element.appendChild(temp_container);
    setSpinnerToDiv('temp_container', 'Fetching features...');
    setSpinnerToDiv('board_list', 'Fetching boards...');
    pending_update_calls += 1;

    let boards = boards904.boards;
    let new_board = boards904.default_board;
    let new_features = boards904.features;
    Features.reset(new_features);
    updateBoards(boards, new_board);
    fillBuildOptions(new_features);

    enableDisableElementsById(elements_to_block, true);
    pending_update_calls -= 1;
    fetchAndUpdateDefaults();

    // sendAjaxRequestForJsonResponse(request_url)
    //     .then((json_response) => {

    //         let boards = boards90.boards;
    //         let new_board = boards90.default_board;
    //         let new_features = boards90.features;
    //         Features.reset(new_features);
    //         updateBoards(boards, new_board);
    //         fillBuildOptions(new_features);
    //     })
    //     .catch((message) => {
    //         console.log("Boards and features update failed. "+message);
    //     })
    //     .finally(() => {
    //         enableDisableElementsById(elements_to_block, true);
    //         pending_update_calls -= 1;
    //         fetchAndUpdateDefaults();
    //     });
}

function updateBoards(all_boards, new_board) {
    let board_element = document.getElementById('board');
    let old_board = board_element ? board.value : '';
    fillBoards(all_boards, new_board);
    if (old_board != new_board) {
        onBoardChange(new_board);
    }
}

function onBoardChange(new_board) {
    fetchAndUpdateDefaults();
}

function fetchAndUpdateDefaults() {
    // return early if there is an unresolved promise (i.e., there is an ongoing ajax call)
    if (pending_update_calls > 0) {
        return;
    }
    elements_to_block = ['reset_def'];
    document.getElementById('reset_def').innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Fetching defaults';
    enableDisableElementsById(elements_to_block, false);
    let version = document.getElementById('version').value;
    let vehicle = document.getElementById('vehicle').value;
    let board = document.getElementById('board').value;

    let arr = version.split("/");
    let remote = arr.shift();
    let commit_ref = arr.join("/");
    commit_ref = btoa(commit_ref).replace(/\//g, "_").replace(/\+/g, "-"); // url-safe base64 encoding
    let request_url = '/get_defaults/'+vehicle+'/'+remote+'/'+commit_ref+'/'+board;
    
    Features.updateDefaults(defaults904);
    if (document.getElementById('auto_apply_def').checked) {
        Features.applyDefaults();
    }
    enableDisableElementsById(elements_to_block, true);
    document.getElementById('reset_def').innerHTML = '<i class="bi bi-arrow-counterclockwise me-2"></i>Reset feature defaults';

    // sendAjaxRequestForJsonResponse(request_url)
    //     .then((json_response) => {
    //         Features.updateDefaults(json_response);
    //     })
    //     .catch((message) => {
    //         console.log("Default reset failed. "+message);
    //     })
    //     .finally(() => {
    //         if (document.getElementById('auto_apply_def').checked) {
    //             Features.applyDefaults();
    //         }
    //         enableDisableElementsById(elements_to_block, true);
    //         document.getElementById('reset_def').innerHTML = '<i class="bi bi-arrow-counterclockwise me-2"></i>Reset feature defaults';
    //     });
}

function fillBoards(boards, default_board) {
    let output = document.getElementById('board_list');
    output.innerHTML =  '<label for="board" class="form-label"><strong>Select Board</strong></label>' +
                        '<select name="board" id="board" class="form-select" aria-label="Select Board" onchange="onBoardChange(this.value);"></select>';
    let boardList = document.getElementById("board")
    boards.forEach(board => {
        let opt = document.createElement('option');
        opt.value = board;
        opt.innerHTML = board;
        opt.selected = (board === default_board);
        boardList.appendChild(opt);

        console.log("Hamunds" + boardList)
    });
}


var toggle_all_categories = (() => {
    let all_categories_expanded = init_categories_expanded;

    function toggle_method() {
        // toggle global state
        all_categories_expanded = !all_categories_expanded;

        let all_collapse_elements = document.getElementsByClassName('feature-group');

        for (let i=0; i<all_collapse_elements.length; i+=1) {
            let collapse_element = all_collapse_elements[i];
            collapse_instance = bootstrap.Collapse.getOrCreateInstance(collapse_element);
            if (all_categories_expanded && !collapse_element.classList.contains('show')) {
                collapse_instance.show();
            } else if (!all_categories_expanded && collapse_element.classList.contains('show')) {
                collapse_instance.hide();
            }
        }
    }

    return toggle_method;
})();

function createCategoryCard(category_name, options, expanded) {
    options_html = "";
    options.forEach(option => {
        options_html += '<div class="form-check">' +
                            '<input class="form-check-input" type="checkbox" value="1" name="'+option['label']+'" id="'+option['label']+'" onclick="Features.handleOptionStateChange(this.id, true);">' +
                            '<label class="form-check-label ms-2" for="'+option['label']+'">' +
                                option['description'].replace(/enable/i, "") +
                            '</label>' +
                        '</div>';
    });

    let id_prefix = Features.getCategoryIdByName(category_name);
    let card_element = document.createElement('div');
    card_element.setAttribute('class', 'card ' + (expanded == true ? 'h-100' : ''));
    card_element.id = id_prefix + '_card';
    card_element.innerHTML =    '<div class="card-header ps-3">' +
                                    '<div class="d-flex justify-content-between">' +
                                        '<div class="d-inline-flex">' +
                                            '<span class="align-middle me-3"><input class="form-check-input" type="checkbox" id="'+Features.getCategoryIdByName(category_name)+'" onclick="Features.checkUncheckCategory(\''+category_name+'\', this.checked);"></span>' +
                                            '<strong>' +
                                                '<label for="check-uncheck-category">' + category_name + '</label>' +
                                            '</strong>' +
                                        '</div>' +
                                        '<button class="btn btn-sm btn-outline-secondary" type="button" data-bs-toggle="collapse" data-bs-target="#'+id_prefix+'_collapse" aria-expanded="false" aria-controls="'+id_prefix+'_collapse">' +
                                            '<i class="bi bi-chevron-'+(expanded == true ? 'up' : 'down')+'" id="'+id_prefix+'_icon'+'"></i>' +
                                        '</button>' +
                                    '</div>' +
                                '</div>';
    let collapse_element = document.createElement('div');
    collapse_element.setAttribute('class', 'feature-group collapse '+(expanded == true ? 'show' : ''));
    collapse_element.id = id_prefix + '_collapse';
    collapse_element.innerHTML = '<div class="container-fluid px-3 py-2">'+options_html+'</div>';
    card_element.appendChild(collapse_element);

    // add relevent event listeners
    collapse_element.addEventListener('hide.bs.collapse', () => {
        card_element.classList.remove('h-100');
        document.getElementById(id_prefix+'_icon').setAttribute('class', 'bi bi-chevron-down');
    });
    collapse_element.addEventListener('shown.bs.collapse', () => {
        card_element.classList.add('h-100');
        document.getElementById(id_prefix+'_icon').setAttribute('class', 'bi bi-chevron-up');
    });

    return card_element;                  
}

function fillBuildOptions(buildOptions) {
    let output = document.getElementById('build_options');
    output.innerHTML =  `<div class="d-flex mb-3 justify-content-between">
                            <div class="d-flex d-flex align-items-center">
                                <p class="card-text"><strong>Available features for the current selection are:</strong></p>
                            </div>
                            <button type="button" class="btn btn-outline-primary" id="exp_col_button" onclick="toggle_all_categories();"><i class="bi bi-chevron-expand me-2"></i>Expand/Collapse all categories</button> 
                        </div>`;

    buildOptions.forEach((category, cat_idx) => {
        if (cat_idx % 4 == 0) {
            let new_row = document.createElement('div');
            new_row.setAttribute('class', 'row');
            new_row.id = 'category_'+parseInt(cat_idx/4)+'_row';
            output.appendChild(new_row);
        }
        let col_element = document.createElement('div');
        col_element.setAttribute('class', 'col-md-3 col-sm-6 mb-2');
        col_element.appendChild(createCategoryCard(category['name'], category['options'], init_categories_expanded));
        document.getElementById('category_'+parseInt(cat_idx/4)+'_row').appendChild(col_element);
    });
}

// returns a Promise
// the promise is resolved when we recieve status code 200 from the AJAX request
// the JSON response for the request is returned in such case
// the promise is rejected when the status code is not 200
// the status code is returned in such case
function sendAjaxRequestForJsonResponse(url) {
    return new Promise((resolve, reject) => {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', url);

        // disable cache, thanks to: https://stackoverflow.com/questions/22356025/force-cache-control-no-cache-in-chrome-via-xmlhttprequest-on-f5-reload
        xhr.setRequestHeader("Cache-Control", "no-cache, no-store, max-age=0");
        xhr.setRequestHeader("Expires", "Tue, 01 Jan 1980 1:00:00 GMT");
        xhr.setRequestHeader("Pragma", "no-cache");

        xhr.onload = function () {
            if (xhr.status == 200) {
                resolve(JSON.parse(xhr.response));
            } else {
                reject("Got response:"+xhr.response+" (Status Code: "+xhr.status+")");
            }
        }
        xhr.send();
    });
}

function fillVehicles(vehicles, vehicle_to_select) {
    var output = document.getElementById('vehicle_list');
    output.innerHTML =  '<label for="vehicle" class="form-label"><strong>Select Vehicle</strong></label>' +
                        '<select name="vehicle" id="vehicle" class="form-select" aria-label="Select Vehicle" onchange="onVehicleChange(this.value);"></select>';
    vehicleList = document.getElementById("vehicle");
    vehicles.forEach(vehicle_name => {
        opt = document.createElement('option');
        opt.value = vehicle_name;
        opt.innerHTML = vehicle_name;
        opt.selected = (vehicle_name === vehicle_to_select);
        vehicleList.appendChild(opt);
    });
}

function compareVersionNums(a, b) {
  const versionRegex = /(\d+)\.(\d+)\.(\d+)/;

  const [, aMajor, aMinor, aPatch] = a.match(versionRegex).map(Number);
  const [, bMajor, bMinor, bPatch] = b.match(versionRegex).map(Number);

  if (aMajor !== bMajor) return bMajor - aMajor;
  if (aMinor !== bMinor) return bMinor - aMinor;
  return bPatch - aPatch;
}

function sortVersions(versions) {
    const order = {
        "beta"  : 0,
        "latest": 1,
        "stable": 2,
        "tag"   : 3,
    }

    versions.sort((a, b) => {
        const version_a_type = a.title.split(" ")[0].toLowerCase();
        const version_b_type = b.title.split(" ")[0].toLowerCase();

        // sort the version types in order mentioned above
        if (version_a_type != version_b_type) {
            return order[version_a_type] - order[version_b_type];
        }

        // for numbered versions, do reverse sorting to make sure recent versions come first
        if (version_a_type == "stable" || version_b_type == "beta") {
            const version_a_num = a.title.split(" ")[1];
            const version_b_num = b.title.split(" ")[1];

            return compareVersionNums(version_a_num, version_b_num);
        }

        return a.title.localeCompare(b.title);
    });

    // Push the first stable version in the list to the top
    const firstStableIndex = versions.findIndex(v => v.title.split(" ")[0].toLowerCase() === "stable");
    if (firstStableIndex !== -1) {
        const stableVersion = versions.splice(firstStableIndex, 1)[0];
        versions.unshift(stableVersion);
    }

    return versions;
}

function fillVersions(versions, version_to_select) {
    var output = document.getElementById('version_list');
    output.innerHTML =  '<label for="version" class="form-label"><strong>Select Version</strong></label>' +
                        '<select name="version" id="version" class="form-select" aria-label="Select Version" onchange="onVersionChange(this.value);"></select>';
    versionList = document.getElementById("version");

    versions.forEach(version => {
        opt = document.createElement('option');
        opt.value = version.id;
        opt.innerHTML = version.title;
        opt.selected = (version.id === version_to_select);
        versionList.appendChild(opt);
    });
}
