/*
 Navicat Premium Dump SQL

 Source Server         : localhost_3306_1
 Source Server Type    : MySQL
 Source Server Version : 80037 (8.0.37)
 Source Host           : localhost:3306
 Source Schema         : project

 Target Server Type    : MySQL
 Target Server Version : 80037 (8.0.37)
 File Encoding         : 65001

 Date: 08/04/2026 14:47:37
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for chongwufenlei
-- ----------------------------
DROP TABLE IF EXISTS `chongwufenlei`;
CREATE TABLE `chongwufenlei`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `chongwuleixing` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '宠物类型',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `chongwuleixing`(`chongwuleixing` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1710985724788 CHARACTER SET = utf8mb3 COLLATE = utf8mb3_general_ci COMMENT = '宠物分类' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of chongwufenlei
-- ----------------------------
INSERT INTO `chongwufenlei` VALUES (61, '2024-03-15 12:03:25', '犬类');
INSERT INTO `chongwufenlei` VALUES (62, '2024-03-15 12:03:25', '猫类');

-- ----------------------------
-- Table structure for chongwuxinxi
-- ----------------------------
DROP TABLE IF EXISTS `chongwuxinxi`;
CREATE TABLE `chongwuxinxi`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `chongwumingcheng` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '宠物名称',
  `chongwutupian` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL COMMENT '宠物图片',
  `chongwuleixing` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '宠物类型',
  `chongwupinzhong` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '宠物品种',
  `chongwuxingbie` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '宠物性别',
  `chongwunianling` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '宠物年龄',
  `jiankangzhuangkuang` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL COMMENT '健康状况',
  `lingyangtiaojian` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL COMMENT '领养条件',
  `chongwuzhuangtai` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '宠物状态',
  `storeupnum` int NULL DEFAULT NULL COMMENT '收藏数量',
  `userid` bigint NULL DEFAULT NULL COMMENT '用户ID',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1766728528335 CHARACTER SET = utf8mb3 COLLATE = utf8mb3_general_ci COMMENT = '宠物信息' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of chongwuxinxi
-- ----------------------------
INSERT INTO `chongwuxinxi` VALUES (1, '2025-12-25 17:08:27', '小白', 'file/chongwuxinxiChongwutupian1.jpg,file/chongwuxinxiChongwutupian2.jpg,file/chongwuxinxiChongwutupian3.jpg', '犬类', '萨摩耶', '公', '2岁', '身体健康，已接种全部疫苗，定期驱虫', '1. 有固定住所；2. 有稳定收入；3. 愿意定期反馈宠物情况', '已领养', 15, 7);
INSERT INTO `chongwuxinxi` VALUES (2, '2025-12-25 17:08:27', '花花', 'file/chongwuxinxiChongwutupian2.jpg,file/chongwuxinxiChongwutupian3.jpg,file/chongwuxinxiChongwutupian4.jpg', '猫类', '美短', '母', '1岁', '身体健康，已绝育，疫苗齐全', '1. 不抛弃不放弃；2. 愿意提供猫粮等基础物资；3. 家中无过敏人群', '已领养', 28, 7);
INSERT INTO `chongwuxinxi` VALUES (3, '2025-12-25 17:08:27', '大黄', 'file/chongwuxinxiChongwutupian3.jpg,file/chongwuxinxiChongwutupian4.jpg,file/chongwuxinxiChongwutupian5.jpg', '犬类', '中华田园犬', '公', '3岁', '身体健康，性格温顺，无传染病史', '1. 有养狗经验优先；2. 接受上门回访；3. 能保证每日遛狗', '已领养', 8, 7);
INSERT INTO `chongwuxinxi` VALUES (4, '2025-12-25 17:08:27', '咪咪', 'file/chongwuxinxiChongwutupian4.jpg,file/chongwuxinxiChongwutupian5.jpg,file/chongwuxinxiChongwutupian6.jpg', '猫类', '布偶猫', '母', '8个月', '身体健康，活泼好动，已接种基础疫苗', '1. 室内饲养；2. 定期给猫咪做体检；3. 愿意陪伴猫咪成长', '已领养', 45, 7);
INSERT INTO `chongwuxinxi` VALUES (5, '2025-12-25 17:08:27', '旺财', 'file/chongwuxinxiChongwutupian5.jpg,file/chongwuxinxiChongwutupian6.jpg,file/chongwuxinxiChongwutupian7.jpg', '犬类', '金毛寻回犬', '公', '1岁半', '身体健康，性格亲人，会简单指令', '1. 有足够活动空间；2. 定期梳理毛发；3. 不随意遗弃', '已领养', 32, 7);
INSERT INTO `chongwuxinxi` VALUES (6, '2025-12-25 17:08:27', '团团', 'file/chongwuxinxiChongwutupian6.jpg,file/chongwuxinxiChongwutupian7.jpg,file/chongwuxinxiChongwutupian8.jpg', '猫类', '英短蓝猫', '公', '1岁', '身体健康，温顺粘人，已绝育', '1. 提供舒适的居住环境；2. 固定喂食优质猫粮；3. 接受偶尔回访', '已领养', 29, 7);
INSERT INTO `chongwuxinxi` VALUES (1766718367870, '2025-12-26 11:06:07', '测试', 'file/1766718355116.png', '犬类', '测试', '公', '3', '测试', '测试', '已领养', 0, 7);
INSERT INTO `chongwuxinxi` VALUES (1766728528334, '2025-12-26 13:55:27', '写写写', 'file/1766728526568.png', '犬类', '写写写', '公', '3', '出v尺寸', '吃吃吃', '已领养', 0, 7);

-- ----------------------------
-- Table structure for config
-- ----------------------------
DROP TABLE IF EXISTS `config`;
CREATE TABLE `config`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `name` varchar(100) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '配置参数名称',
  `value` varchar(100) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '配置参数值',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 4 CHARACTER SET = utf8mb3 COLLATE = utf8mb3_general_ci COMMENT = '配置文件' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of config
-- ----------------------------
INSERT INTO `config` VALUES (1, 'swiper1', 'file/picture4.jpg');
INSERT INTO `config` VALUES (2, 'swiper2', 'file/picture5.jpg');
INSERT INTO `config` VALUES (3, 'swiper3', 'file/picture6.jpg');

-- ----------------------------
-- Table structure for discusschongwuxinxi
-- ----------------------------
DROP TABLE IF EXISTS `discusschongwuxinxi`;
CREATE TABLE `discusschongwuxinxi`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `refid` bigint NOT NULL COMMENT '关联表id',
  `userid` bigint NOT NULL COMMENT '用户id',
  `avatarurl` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL COMMENT '头像',
  `nickname` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '用户名',
  `content` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '评论内容',
  `reply` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL COMMENT '回复内容',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1766651800040 CHARACTER SET = utf8mb3 COLLATE = utf8mb3_general_ci COMMENT = '宠物信息评论表' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of discusschongwuxinxi
-- ----------------------------
INSERT INTO `discusschongwuxinxi` VALUES (1710984876073, '2024-03-21 01:34:35', 71, 1710504664535, '', '11', '1111111111111111111111', '');
INSERT INTO `discusschongwuxinxi` VALUES (1761185532006, '2025-10-23 10:12:11', 76, 51, 'file/yonghuTouxiang1.jpg', '账号1', '666', NULL);
INSERT INTO `discusschongwuxinxi` VALUES (1766651800039, '2025-12-25 16:36:39', 72, 1710504664535, '', '11', '555', NULL);

-- ----------------------------
-- Table structure for jiankangdangan
-- ----------------------------
DROP TABLE IF EXISTS `jiankangdangan`;
CREATE TABLE `jiankangdangan`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `chongwu_id` bigint NOT NULL COMMENT '宠物ID',
  `chongwumingcheng` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '宠物名称',
  `jilushijian` datetime NULL DEFAULT NULL COMMENT '记录时间',
  `tiwen` varchar(50) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '体温（℃）',
  `tizhong` varchar(50) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '体重（kg）',
  `jiankangzhuangkuang` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '健康状况',
  `beizhu` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL COMMENT '备注',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1766716665410 CHARACTER SET = utf8mb3 COLLATE = utf8mb3_general_ci COMMENT = '健康档案' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of jiankangdangan
-- ----------------------------
INSERT INTO `jiankangdangan` VALUES (1, '2025-12-25 10:00:00', 1, '小白', '2025-12-25 10:00:00', '38.5', '5.2', '良好', '精神状态良好，活泼好动');
INSERT INTO `jiankangdangan` VALUES (2, '2025-12-25 11:00:00', 2, '花花', '2025-12-25 11:00:00', '38.8', '3.8', '一般', '食欲稍有减退，需观察');
INSERT INTO `jiankangdangan` VALUES (3, '2025-12-25 12:00:00', 3, '大黄', '2025-12-25 12:00:00', '38.3', '7.5', '健康', '健康状况良好');
INSERT INTO `jiankangdangan` VALUES (1766716665409, '2025-12-26 10:37:45', 5, '旺财', '2025-12-26 10:37:18', '37', '4', '健康', '测试');

-- ----------------------------
-- Table structure for jiankangtixing
-- ----------------------------
DROP TABLE IF EXISTS `jiankangtixing`;
CREATE TABLE `jiankangtixing`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `chongwu_id` bigint NOT NULL COMMENT '宠物ID',
  `chongwumingcheng` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '宠物名称',
  `tixingleixing` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '提醒类型',
  `tixingneirong` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '提醒内容',
  `tixingshijian` datetime NULL DEFAULT NULL COMMENT '提醒时间',
  `shifouwancheng` varchar(50) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT '未完成' COMMENT '是否完成',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 7 CHARACTER SET = utf8mb3 COLLATE = utf8mb3_general_ci COMMENT = '健康提醒' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of jiankangtixing
-- ----------------------------
INSERT INTO `jiankangtixing` VALUES (1, '2025-12-25 08:00:00', 1, '小白', '疫苗接种', '狂犬疫苗到期提醒，请及时接种', '2026-11-25 10:00:00', '未完成');
INSERT INTO `jiankangtixing` VALUES (2, '2025-12-25 08:00:00', 2, '花花', '驱虫提醒', '该进行体内驱虫了', '2026-01-01 10:00:00', '未完成');
INSERT INTO `jiankangtixing` VALUES (3, '2025-12-10 09:00:00', 4, '大黄', '复查提醒', '上呼吸道感染复查', '2025-12-27 14:00:00', '已完成');

-- ----------------------------
-- Table structure for menu
-- ----------------------------
DROP TABLE IF EXISTS `menu`;
CREATE TABLE `menu`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `menujson` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL COMMENT '菜单',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 2 CHARACTER SET = utf8mb3 COLLATE = utf8mb3_general_ci COMMENT = '菜单' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of menu
-- ----------------------------
INSERT INTO `menu` VALUES (1, '2024-03-15 12:03:25', '[{\"backMenu\": [{\"child\": [{\"appFrontIcon\": \"cuIcon-rank\",\"buttons\": [\"新增\", \"查看\", \"修改\", \"删除\"],\"menu\": \"轮播图\",\"menuJump\": \"列表\",\"tableName\": \"config\"}],\"fontClass\": \"icon-common38\",\"menu\": \"轮播图管理\",\"unicode\": \"&#xeeb2;\"},{\"child\": [{\"appFrontIcon\": \"cuIcon-similar\",\"buttons\": [\"新增\", \"查看\", \"修改\", \"删除\"],\"menu\": \"用户\",\"menuJump\": \"列表\",\"tableName\": \"yonghu\"}],\"fontClass\": \"icon-user7\",\"menu\": \"用户管理\",\"unicode\": \"&#xef9d;\"},{\"child\": [{\"appFrontIcon\": \"cuIcon-skin\",\"buttons\": [\"新增\", \"查看\", \"修改\", \"删除\"],\"menu\": \"动物分类\",\"menuJump\": \"列表\",\"tableName\": \"chongwufenlei\"}],\"fontClass\": \"icon-common6\",\"menu\": \"动物分类管理\",\"unicode\": \"&#xedad;\"},{\"child\": [{\"appFrontIcon\": \"cuIcon-circle\",\"buttons\": [\"新增\", \"查看\", \"修改\", \"删除\", \"查看评论\"],\"menu\": \"宠物\",\"menuJump\": \"列表\",\"tableName\": \"chongwuxinxi\"}],\"fontClass\": \"icon-common25\",\"menu\": \"宠物管理\",\"unicode\": \"&#xee09;\"},{\"child\": [{\"appFrontIcon\": \"cuIcon-album\",\"buttons\": [\"新增\", \"查看\", \"修改\", \"删除\"],\"menu\": \"动物资讯\",\"menuJump\": \"列表\",\"tableName\": \"news\"}],\"fontClass\": \"icon-common24\",\"menu\": \"动物资讯管理\",\"unicode\": \"&#xee07;\"},{\"child\": [{\"appFrontIcon\": \"cuIcon-notice\",\"buttons\": [\"新增\", \"查看\", \"修改\", \"删除\"],\"menu\": \"健康提醒\",\"menuJump\": \"列表\",\"tableName\": \"jiankangtixing\"}],\"fontClass\": \"icon-common35\",\"menu\": \"健康提醒管理\",\"unicode\": \"&#xee9f;\"},{\"child\": [{\"appFrontIcon\": \"cuIcon-form\",\"buttons\": [\"新增\", \"查看\", \"修改\", \"删除\"],\"menu\": \"托管需求\",\"menuJump\": \"列表\",\"tableName\": \"tuoguanxuqiu\"}],\"fontClass\": \"icon-common28\",\"menu\": \"托管需求管理\",\"unicode\": \"&#xee15;\"},{\"child\": [{\"appFrontIcon\": \"cuIcon-list\",\"buttons\": [\"查看\", \"修改\", \"删除\"],\"menu\": \"托管订单\",\"menuJump\": \"列表\",\"tableName\": \"tuoguandingdan\"}],\"fontClass\": \"icon-common29\",\"menu\": \"托管订单管理\",\"unicode\": \"&#xee16;\"}],\"frontMenu\": [{\"child\": [{\"appFrontIcon\": \"cuIcon-discover\",\"buttons\": [\"查看\"],\"menu\": \"动物资讯\",\"menuJump\": \"列表\",\"tableName\": \"news\"}],\"menu\": \"动物资讯管理\"},{\"child\": [{\"appFrontIcon\": \"cuIcon-cardboard\",\"buttons\": [\"查看\", \"查看评论\", \"申请领养\"],\"menu\": \"宠物\",\"menuJump\": \"列表\",\"tableName\": \"chongwuxinxi\"}],\"menu\": \"宠物管理\"}],\"hasBackLogin\": \"是\",\"hasBackRegister\": \"否\",\"hasFrontLogin\": \"否\",\"hasFrontRegister\": \"否\",\"roleName\": \"管理员\",\"tableName\": \"users\"},{\"backMenu\": [{\"child\": [{\"appFrontIcon\": \"cuIcon-goods\",\"buttons\": [\"查看\", \"删除\"],\"menu\": \"我的收藏\",\"menuJump\": \"1\",\"tableName\": \"storeup\"}],\"fontClass\": \"icon-common37\",\"menu\": \"我的收藏管理\",\"unicode\": \"&#xeea4;\"},{\"child\": [{\"appFrontIcon\": \"cuIcon-form\",\"buttons\": [\"新增\", \"查看\", \"修改\", \"删除\"],\"menu\": \"托管需求\",\"menuJump\": \"列表\",\"tableName\": \"tuoguanxuqiu\"}],\"fontClass\": \"icon-common28\",\"menu\": \"托管需求管理\",\"unicode\": \"&#xee15;\"},{\"child\": [{\"appFrontIcon\": \"cuIcon-list\",\"buttons\": [\"查看\", \"修改\"],\"menu\": \"托管订单\",\"menuJump\": \"列表\",\"tableName\": \"tuoguandingdan\"}],\"fontClass\": \"icon-common29\",\"menu\": \"托管订单管理\",\"unicode\": \"&#xee16;\"}],\"frontMenu\": [{\"child\": [{\"appFrontIcon\": \"cuIcon-discover\",\"buttons\": [\"查看\"],\"menu\": \"动物资讯\",\"menuJump\": \"列表\",\"tableName\": \"news\"}],\"menu\": \"动物资讯管理\"},{\"child\": [{\"appFrontIcon\": \"cuIcon-cardboard\",\"buttons\": [\"查看\", \"查看评论\", \"申请领养\"],\"menu\": \"宠物\",\"menuJump\": \"列表\",\"tableName\": \"chongwuxinxi\"}],\"menu\": \"宠物管理\"}],\"hasBackLogin\": \"否\",\"hasBackRegister\": \"否\",\"hasFrontLogin\": \"是\",\"hasFrontRegister\": \"是\",\"roleName\": \"用户\",\"tableName\": \"yonghu\"}]\r\n');

-- ----------------------------
-- Table structure for news
-- ----------------------------
DROP TABLE IF EXISTS `news`;
CREATE TABLE `news`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `title` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '标题',
  `introduction` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL COMMENT '简介',
  `picture` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '图片',
  `content` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '内容',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 43 CHARACTER SET = utf8mb3 COLLATE = utf8mb3_general_ci COMMENT = '宠物资讯' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of news
-- ----------------------------
INSERT INTO `news` VALUES (37, '2025-12-26 11:41:37', '新手必看！狗狗科学喂养全指南', '很多新手铲屎官容易陷入喂养误区，本文详细讲解不同年龄段狗狗的饮食搭配、喂食频率及禁忌食物，帮助狗狗健康成长。', 'file/newsPicture1.jpg', '一、幼犬喂养（1-6个月）：此阶段狗狗生长发育迅速，需选择高蛋白、高钙的幼犬专用粮，每天喂食3-4次，每次量以狗狗10分钟内吃完为宜，避免喂食牛奶、巧克力等食物，容易引发腹泻或中毒。二、成犬喂养（7个月-8岁）：根据狗狗体型大小选择对应成犬粮，中型犬每天喂食2次，大型犬可适当增加喂食量，可搭配少量新鲜蔬菜（如胡萝卜、西兰花）补充维生素，但需避免洋葱、大蒜等有毒食材。三、老年犬喂养（8岁以上）：选择低脂、易消化的老年犬粮，每天喂食2次，可将狗粮用温水泡软后喂食，减轻狗狗肠胃负担，同时适当补充关节养护类营养品。');
INSERT INTO `news` VALUES (38, '2025-12-26 11:41:37', '告别猫毛满天飞！猫咪毛发护理实用技巧', '猫咪毛发不仅影响颜值，更关联其身体健康，本文分享日常梳毛、洗护、饮食调理等技巧，让猫咪毛发顺滑有光泽。', 'file/newsPicture2.jpg', '1. 日常梳毛：短毛猫建议每天梳理1次，长毛猫每天梳理2次，使用专用针梳或排梳，从颈部开始顺着毛发生长方向梳理，避免用力拉扯，既能去除浮毛，还能促进猫咪血液循环。2. 定期洗护：短毛猫每2-3个月洗澡1次，长毛猫每1-2个月洗澡1次，需使用猫咪专用沐浴露，洗澡后及时用吹风机吹干毛发，防止感冒和皮肤病。3. 饮食调理：在猫粮中适当添加卵磷脂、鱼油等营养品，补充毛发所需营养，减少掉毛和毛发干枯问题，同时保证猫咪充足饮水，维持身体代谢。');
INSERT INTO `news` VALUES (39, '2025-12-26 11:41:37', '适合公寓饲养的5种小型宠物，可爱又省心', '对于公寓住户来说，选择体型小巧、易打理的宠物尤为重要，本文推荐5种热门小型宠物，附饲养核心要点。', 'file/newsPicture3.jpg', '一、侏儒兔：体型小巧，性格温顺，饲养空间小，主食以提摩西草和兔粮为主，需定期清理兔笼，注意提供磨牙玩具，防止牙齿过度生长。二、仓鼠：夜间活动动物，饲养笼无需过大，主食为仓鼠粮，搭配少量五谷杂粮，注意保持笼内干燥，避免仓鼠湿尾症。三、蜜袋鼯：黏人可爱，能与人互动，需成对饲养，主食以蜜袋鼯专用粮为主，搭配水果和昆虫，饲养环境温度需保持在20-30℃。四、龙猫：毛发柔软，性格独立，主食为提摩西草和龙猫粮，需提供浴沙让其自行清洁，避免频繁洗澡。五、芦丁鸡：体型迷你，饲养简单，主食为芦丁鸡专用饲料，可适当搭配蔬菜碎，饲养空间只需小型饲养箱即可。');
INSERT INTO `news` VALUES (40, '2025-12-26 11:41:37', '宠物疫苗接种不可忽视！新手铲屎官必备攻略', '疫苗接种是预防宠物烈性传染病的关键，本文详细介绍宠物疫苗种类、接种时间及注意事项，避免踩坑。', 'file/newsPicture4.jpg', '一、狗狗疫苗：核心疫苗包括犬瘟热、犬细小病毒、犬腺病毒、狂犬病疫苗。首次接种时间为出生45天左右，先接种二联苗，间隔21天接种四联/六联苗，再间隔21天接种四联/六联苗+狂犬疫苗，之后每年加强接种1次四联苗+狂犬疫苗即可。二、猫咪疫苗：核心疫苗包括猫瘟热、猫鼻支、猫杯状病毒、狂犬病疫苗。首次接种时间为出生50天左右，间隔21天接种妙三多（三联苗），再间隔21天接种妙三多+狂犬疫苗，之后每年加强接种1次妙三多+狂犬疫苗。三、接种注意事项：1. 宠物接种前需保证身体健康，无感冒、腹泻、发烧等症状；2. 接种后需在宠物医院观察30分钟，防止过敏反应；3. 接种后7天内避免给宠物洗澡、外出及更换饮食；4. 幼宠未完成全部疫苗接种前，禁止外出接触其他宠物。');
INSERT INTO `news` VALUES (41, '2025-12-26 11:41:37', '宠物乱咬东西、随地大小便？教你正确纠正方法', '很多宠物会出现乱咬家具、随地大小便等不良行为，新手铲屎官无需打骂，掌握这些方法轻松纠正。', 'file/newsPicture5.jpg', '一、随地大小便纠正：1. 定点引导：准备宠物尿垫或猫砂盆，放置在固定位置，当宠物出现低头嗅闻、转圈等排便信号时，及时将其引导至定点位置，排便后给予零食奖励，强化记忆。2. 及时清理：宠物乱排便后，需用专用除味剂清理干净，避免残留气味导致宠物再次在同一位置排便，切勿打骂宠物，否则会让宠物产生恐惧心理。二、乱咬东西纠正：1. 提供替代玩具：给宠物准备磨牙棒、咬胶、毛绒玩具等，满足其咀嚼需求，当宠物咬玩具时给予奖励，咬家具时及时制止并引导至玩具处。2. 环境隔离：外出时可将宠物关在笼子或围栏内，避免接触贵重家具，同时在家具表面喷洒宠物不喜欢的气味（如柑橘味），减少咬噬行为。三、核心原则：纠正宠物行为需耐心，以正向激励为主，避免体罚，宠物形成良好行为需要一定时间，坚持引导即可见效。');
INSERT INTO `news` VALUES (42, '2025-12-26 11:41:37', '如何陪伴宠物安度晚年？老年宠物护理核心要点', '当宠物进入老年期，身体机能会逐渐下降，需要铲屎官给予特殊照顾，本文从饮食、运动、医疗等方面分享护理技巧。', 'file/newsPicture6.jpg', '一、饮食护理：1. 调整饮食结构：选择低脂、高蛋白、易消化的老年专用粮，避免喂食高油高盐的人类食物，减轻宠物肠胃和肾脏负担。2. 少量多餐：老年宠物肠胃消化能力减弱，可将每天的喂食量分成3-4次喂食，避免一次性喂食过多导致腹胀。3. 补充营养：适当补充关节养护品（如氨糖）、益生菌、维生素等，改善老年宠物关节问题和肠胃功能。二、运动护理：选择温和的运动方式，如慢走、室内互动游戏等，避免剧烈运动，每天运动时间控制在15-30分钟即可，既能维持宠物体能，又能避免关节损伤。三、医疗护理：1. 定期体检：老年宠物建议每6个月进行1次全面体检，重点检查肝肾功能、血糖、关节等指标，做到疾病早发现、早治疗。2. 日常观察：密切关注宠物的饮食、饮水、排便及精神状态，若出现食欲下降、嗜睡、行动迟缓等异常，及时就医检查。');

-- ----------------------------
-- Table structure for storeup
-- ----------------------------
DROP TABLE IF EXISTS `storeup`;
CREATE TABLE `storeup`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `refid` bigint NULL DEFAULT NULL COMMENT 'refid',
  `tablename` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '表名',
  `name` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '名称',
  `picture` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '图片',
  `type` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '类型(1:收藏,21:赞,22:踩,31:竞拍参与,41:关注)',
  `inteltype` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '推荐类型',
  `remark` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '备注',
  `userid` bigint NOT NULL COMMENT '用户id',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1710984867670 CHARACTER SET = utf8mb3 COLLATE = utf8mb3_general_ci COMMENT = '我的收藏' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of storeup
-- ----------------------------
INSERT INTO `storeup` VALUES (1710984867669, '2024-03-21 01:34:27', 71, 'chongwuxinxi', '流浪动物名称1', 'file/chongwuxinxiChongwutupian1.jpg', '1', NULL, NULL, 1710504664535);

-- ----------------------------
-- Table structure for tijianbagao
-- ----------------------------
DROP TABLE IF EXISTS `tijianbagao`;
CREATE TABLE `tijianbagao`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `chongwu_id` bigint NOT NULL COMMENT '宠物ID',
  `chongwumingcheng` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '宠物名称',
  `tijianshijian` datetime NULL DEFAULT NULL COMMENT '体检时间',
  `tijianjigou` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '体检机构',
  `jianchajieguo` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL COMMENT '检查结果',
  `yishengjianyi` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL COMMENT '医生建议',
  `beizhu` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL COMMENT '备注',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1766717660504 CHARACTER SET = utf8mb3 COLLATE = utf8mb3_general_ci COMMENT = '体检报告' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of tijianbagao
-- ----------------------------
INSERT INTO `tijianbagao` VALUES (1, '2025-12-15 10:00:00', 1, '小白', '2025-12-15 10:00:00', '宠物医院A', '体温38.6℃，体重5.3kg，心肺听诊正常，血液检查各项指标正常', '健康状况良好，建议定期复查，保持良好饮食习惯', '半年后复查');
INSERT INTO `tijianbagao` VALUES (2, '2025-12-20 14:00:00', 2, '花花', '2025-12-20 14:00:00', '宠物医院B', '体温38.9℃，体重3.9kg，白细胞偏高，X光显示肺部有轻微阴影', '轻度上呼吸道感染，建议抗炎治疗，一周后复查', '需要密切观察病情变化');
INSERT INTO `tijianbagao` VALUES (3, '2025-12-18 09:30:00', 3, '大黄', '2025-12-18 09:30:00', '宠物医院C', '体温38.4℃，体重7.6kg，各项检查指标正常，健康状况良好', '保持现有饮食和运动习惯', '一年后常规体检');

-- ----------------------------
-- Table structure for token
-- ----------------------------
DROP TABLE IF EXISTS `token`;
CREATE TABLE `token`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `userid` bigint NOT NULL COMMENT '用户id',
  `username` varchar(100) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '用户名',
  `tablename` varchar(100) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '表名',
  `role` varchar(100) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '角色',
  `token` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '密码',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '新增时间',
  `expiratedtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '过期时间',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 8 CHARACTER SET = utf8mb3 COLLATE = utf8mb3_general_ci COMMENT = 'token表' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of token
-- ----------------------------
INSERT INTO `token` VALUES (1, 1710504664535, '11', 'yonghu', '用户', 'jz9la3txlv9n82znlqojpcl3v0ntfse0', '2024-03-15 12:11:09', '2025-12-25 19:18:30');
INSERT INTO `token` VALUES (2, 1, 'admin', 'users', '管理员', 'krbbcsutop4bkzkgsx0590k9dtbdbrf5', '2024-03-21 01:34:54', '2026-04-08 15:47:05');
INSERT INTO `token` VALUES (3, 51, '账号1', 'yonghu', '用户', '8thdkszlscacp19vjqfeppefnq85o8xs', '2025-10-22 11:33:51', '2025-12-25 19:14:28');
INSERT INTO `token` VALUES (4, 1, 'jiuzhu01', 'jiuzhuzhan', '救助站', 'wxa6xbggilxhd4mwsejw8mvlr24gzem0', '2025-10-22 15:05:18', '2025-12-01 11:24:29');
INSERT INTO `token` VALUES (5, 1764662214378, '111', 'yonghu', '用户', 'l2d84mz3xltm7irhpeov7n72orowb2ns', '2025-12-02 15:56:58', '2025-12-02 16:56:58');
INSERT INTO `token` VALUES (6, 7, '11', 'yonghu', '用户', 'zhqnzdtkvs05c2yf69sci91vvkh74qny', '2025-12-25 18:20:22', '2026-04-08 15:46:40');
INSERT INTO `token` VALUES (7, 1, '账号1', 'yonghu', '用户', 'cbhitvwxwh3lfbjpt4s2dx50m7c7e280', '2025-12-25 18:21:02', '2025-12-26 12:06:21');

-- ----------------------------
-- Table structure for tuoguandingdan
-- ----------------------------
DROP TABLE IF EXISTS `tuoguandingdan`;
CREATE TABLE `tuoguandingdan`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `dingdanbianhao` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '订单编号',
  `xuqiu_id` bigint NOT NULL COMMENT '需求ID',
  `xuqiubianhao` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '需求编号',
  `chongwumingcheng` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '宠物名称',
  `tuoguanleixing` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '托管类型',
  `tuoguantianshu` int NULL DEFAULT NULL COMMENT '托管天数',
  `kaishishijian` datetime NULL DEFAULT NULL COMMENT '开始时间',
  `jieshushijian` datetime NULL DEFAULT NULL COMMENT '结束时间',
  `shifufeiyong` decimal(10, 2) NULL DEFAULT NULL COMMENT '实付费用',
  `dingdanzhuangtai` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT '待支付' COMMENT '订单状态',
  `zhifuzhuangtai` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT '未支付' COMMENT '支付状态',
  `zhifushijian` datetime NULL DEFAULT NULL COMMENT '支付时间',
  `jiedanshijian` datetime NULL DEFAULT NULL COMMENT '接单时间',
  `wanchengshijian` datetime NULL DEFAULT NULL COMMENT '完成时间',
  `yonghu_id` bigint NULL DEFAULT NULL COMMENT '用户ID',
  `yonghuxingming` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '用户姓名',
  `lianxidianhua` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '联系电话',
  `beizhu` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL COMMENT '备注',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `dingdanbianhao`(`dingdanbianhao` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1775630842084 CHARACTER SET = utf8mb3 COLLATE = utf8mb3_general_ci COMMENT = '托管订单' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of tuoguandingdan
-- ----------------------------
INSERT INTO `tuoguandingdan` VALUES (1775629990234, '2026-04-08 14:33:09', 'DD20260408143309864', 1775628944507, 'XQ20260408141544351', '花花', '日托', 3333, '2026-04-08 14:00:00', '2035-05-24 14:00:00', 222.00, '已支付', '已支付', '2026-04-08 14:33:28', '2026-04-08 14:33:09', NULL, 7, '11', '11823344', NULL);
INSERT INTO `tuoguandingdan` VALUES (1775630842083, '2026-04-08 14:47:21', 'DD20260408144721816', 1, 'XQ20251226001', '小白', '日托', 7, '2025-12-28 08:00:00', '2026-01-04 18:00:00', 350.00, '待支付', '未支付', NULL, '2026-04-08 14:47:21', NULL, 7, '依依', '13800138000', NULL);

-- ----------------------------
-- Table structure for tuoguanxuqiu
-- ----------------------------
DROP TABLE IF EXISTS `tuoguanxuqiu`;
CREATE TABLE `tuoguanxuqiu`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `xuqiubianhao` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '需求编号',
  `chongwu_id` bigint NULL DEFAULT NULL COMMENT '宠物ID',
  `chongwumingcheng` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '宠物名称',
  `chongwuleixing` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '宠物类型',
  `tuoguanleixing` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '托管类型',
  `tuoguantianshu` int NULL DEFAULT NULL COMMENT '托管天数',
  `kaishishijian` datetime NULL DEFAULT NULL COMMENT '开始时间',
  `jieshushijian` datetime NULL DEFAULT NULL COMMENT '结束时间',
  `teshuxuqiu` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL COMMENT '特殊需求',
  `yujiafeiyong` decimal(10, 2) NULL DEFAULT NULL COMMENT '预计费用',
  `xuqiuzhuangtai` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT '待接单' COMMENT '需求状态',
  `yonghu_id` bigint NULL DEFAULT NULL COMMENT '用户ID',
  `yonghuxingming` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '用户姓名',
  `lianxidianhua` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '联系电话',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `xuqiubianhao`(`xuqiubianhao` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1775628944508 CHARACTER SET = utf8mb3 COLLATE = utf8mb3_general_ci COMMENT = '托管需求' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of tuoguanxuqiu
-- ----------------------------
INSERT INTO `tuoguanxuqiu` VALUES (1, '2025-12-26 14:00:00', 'XQ20251226001', 1, '小白', '犬类', '日托', 7, '2025-12-28 08:00:00', '2026-01-04 18:00:00', '需要每天遛狗两次，喂食狗粮，注意不要喂人类食物', 350.00, '已接单', 7, '依依', '13800138000');
INSERT INTO `tuoguanxuqiu` VALUES (1775628944507, '2026-04-08 14:15:44', 'XQ20260408141544351', 2, '花花', '猫类', '日托', 3333, '2026-04-08 14:00:00', '2035-05-24 14:00:00', '444444444', 222.00, '已接单', 7, '11', '11823344');

-- ----------------------------
-- Table structure for users
-- ----------------------------
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `username` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '用户名',
  `password` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '密码',
  `role` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '角色',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 2 CHARACTER SET = utf8mb3 COLLATE = utf8mb3_general_ci COMMENT = '管理员' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of users
-- ----------------------------
INSERT INTO `users` VALUES (1, '2024-03-15 12:03:25', 'admin', 'admin', '管理员');

-- ----------------------------
-- Table structure for yimiaojilu
-- ----------------------------
DROP TABLE IF EXISTS `yimiaojilu`;
CREATE TABLE `yimiaojilu`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `chongwu_id` bigint NOT NULL COMMENT '宠物ID',
  `chongwumingcheng` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '宠物名称',
  `yimiaomingcheng` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '疫苗名称',
  `jiezhongshijian` datetime NULL DEFAULT NULL COMMENT '接种时间',
  `xiacijieshongshijian` datetime NULL DEFAULT NULL COMMENT '下次接种时间',
  `jiezhongyiyuan` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '接种医院',
  `beizhu` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL COMMENT '备注',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1766716865381 CHARACTER SET = utf8mb3 COLLATE = utf8mb3_general_ci COMMENT = '疫苗记录' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of yimiaojilu
-- ----------------------------
INSERT INTO `yimiaojilu` VALUES (1, '2025-12-01 09:00:00', 1, '小白', '狂犬疫苗1', '2025-12-01 09:00:00', '2026-12-01 09:00:00', '宠物医院A', '第一针狂犬疫苗对对对');
INSERT INTO `yimiaojilu` VALUES (2, '2025-11-15 14:30:00', 2, '花花', '犬六联疫苗', '2025-11-15 14:30:00', '2026-11-15 14:30:00', '宠物医院A', '已完成三针免疫');
INSERT INTO `yimiaojilu` VALUES (3, '2025-12-10 10:00:00', 3, '大黄', '猫三联疫苗', '2025-12-10 10:00:00', '2026-12-10 10:00:00', '宠物医院B', '首次免疫第一针');
INSERT INTO `yimiaojilu` VALUES (1766716865380, '2025-12-26 10:41:04', 6, '团团', '测试', '2025-12-26 10:40:00', '2025-12-29 00:02:00', '测试', '测试');

-- ----------------------------
-- Table structure for yonghu
-- ----------------------------
DROP TABLE IF EXISTS `yonghu`;
CREATE TABLE `yonghu`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `zhanghao` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '账号',
  `xingming` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '姓名',
  `mima` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL COMMENT '密码',
  `touxiang` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL COMMENT '头像',
  `xingbie` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '性别',
  `shouji` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '手机',
  `shengri` date NULL DEFAULT NULL COMMENT '生日',
  `suozaichengshi` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '所在城市',
  `wodechongwu` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '我的宠物',
  `gerenbiaoqian` varchar(200) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT NULL COMMENT '个人标签',
  `wodejianjie` longtext CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL COMMENT '我的简介',
  `zhiyuanzhe_zhuangtai` varchar(20) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT '未申请' COMMENT '志愿者申请状态：未申请/待审核/已通过/已拒绝',
  `shifozhiyuanzhe` varchar(10) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NULL DEFAULT '否' COMMENT '是否志愿者',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `zhanghao`(`zhanghao` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1764662214379 CHARACTER SET = utf8mb3 COLLATE = utf8mb3_general_ci COMMENT = '用户' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of yonghu
-- ----------------------------
INSERT INTO `yonghu` VALUES (1, '2024-03-15 12:03:25', '账号1', '姓名1', '123456', 'file/yonghuTouxiang1.jpg', '男', '19819881111', '2024-03-15', '昆明市', '暂无', '暂无', '我的简介1', '已通过', '是');
INSERT INTO `yonghu` VALUES (2, '2024-03-15 12:03:25', '账号2', '姓名2', '123456', 'file/yonghuTouxiang2.jpg', '男', '19819881112', '2024-03-15', '昆明市', '暂无', '暂无', '我的简介2', '未申请', '否');
INSERT INTO `yonghu` VALUES (3, '2024-03-15 12:03:25', '账号3', '姓名3', '123456', 'file/yonghuTouxiang3.jpg', '男', '19819881113', '2024-03-15', '昆明市', '暂无', '暂无', '我的简介3', '未申请', '否');
INSERT INTO `yonghu` VALUES (4, '2024-03-15 12:03:25', '账号4', '姓名4', '123456', 'file/yonghuTouxiang4.jpg', '男', '19819881114', '2024-03-15', '昆明市', '暂无', '暂无', '我的简介4', '未申请', '否');
INSERT INTO `yonghu` VALUES (5, '2024-03-15 12:03:25', '账号5', '姓名5', '123456', 'file/yonghuTouxiang5.jpg', '男', '19819881115', '2024-03-15', '昆明市', '暂无', '暂无', '我的简介5', '未申请', '否');
INSERT INTO `yonghu` VALUES (6, '2024-03-15 12:03:25', '账号6', '姓名6', '123456', 'file/yonghuTouxiang6.jpg', '男', '19819881116', '2024-03-15', '昆明市', '暂无', '暂无', '我的简介6', '未申请', '否');
INSERT INTO `yonghu` VALUES (7, '2024-03-15 12:11:04', '11', '依依', '11', '', '男', '', NULL, '昆明市', '暂无', '暂无', '', '已通过', '是');
INSERT INTO `yonghu` VALUES (8, '2025-12-02 15:56:54', '111', '111', '111', '', '男', '18173634456', '2025-12-02', '昆明市', '暂无', '暂无', '111', '已通过', '是');

SET FOREIGN_KEY_CHECKS = 1;
