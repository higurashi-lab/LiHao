package com.cl.controller;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.text.ParseException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Map;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Date;
import java.util.List;
import javax.servlet.http.HttpServletRequest;

import com.cl.utils.ValidatorUtils;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.cl.annotation.IgnoreAuth;

import com.cl.entity.YonghuEntity;
import com.cl.entity.view.YonghuView;

import com.cl.service.YonghuService;
import com.cl.service.TokenService;
import com.cl.utils.PageUtils;
import com.cl.utils.R;
import com.cl.utils.MPUtil;
import com.cl.utils.CommonUtil;
import java.io.IOException;

/**
 * 用户
 * 后端接口
 * @author
 * @email
 * @date 2024-03-15 20:03:12
 */
@RestController
@RequestMapping("/yonghu")
public class YonghuController {
    @Autowired
    private YonghuService yonghuService;




    @Autowired
    private TokenService tokenService;

    /**
     * 登录
     */
    @IgnoreAuth
    @RequestMapping(value = "/login")
    public R login(String username, String password, String captcha, HttpServletRequest request) {
        YonghuEntity u = yonghuService.selectOne(new EntityWrapper<YonghuEntity>().eq("zhanghao", username));
        if(u==null || !u.getMima().equals(password)) {
            return R.error("账号或密码不正确");
        }
        String token = tokenService.generateToken(u.getId(), username,"yonghu",  "用户" );
        return R.ok().put("token", token);
    }



    /**
     * 注册
     */
    @IgnoreAuth
    @RequestMapping("/register")
    public R register(@RequestBody YonghuEntity yonghu){
        //ValidatorUtils.validateEntity(yonghu);
        YonghuEntity u = yonghuService.selectOne(new EntityWrapper<YonghuEntity>().eq("zhanghao", yonghu.getZhanghao()));
        if(u!=null) {
            return R.error("注册用户已存在");
        }
        Long uId = new Date().getTime();
        yonghu.setId(uId);
        yonghuService.insert(yonghu);
        return R.ok();
    }


    /**
     * 退出
     */
    @RequestMapping("/logout")
    public R logout(HttpServletRequest request) {
        request.getSession().invalidate();
        return R.ok("退出成功");
    }

    /**
     * 获取用户的session用户信息
     */
    @RequestMapping("/session")
    public R getCurrUser(HttpServletRequest request){
        Long id = (Long)request.getSession().getAttribute("userId");
        YonghuEntity u = yonghuService.selectById(id);
        return R.ok().put("data", u);
    }

    /**
     * 密码重置
     */
    @IgnoreAuth
    @RequestMapping(value = "/resetPass")
    public R resetPass(String username, HttpServletRequest request){
        YonghuEntity u = yonghuService.selectOne(new EntityWrapper<YonghuEntity>().eq("zhanghao", username));
        if(u==null) {
            return R.error("账号不存在");
        }
        u.setMima("123456");
        yonghuService.updateById(u);
        return R.ok("密码已重置为：123456");
    }


    /**
     * 后端列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,YonghuEntity yonghu,
                  HttpServletRequest request){
        EntityWrapper<YonghuEntity> ew = new EntityWrapper<YonghuEntity>();

        PageUtils page = yonghuService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, yonghu), params), params));

        return R.ok().put("data", page);
    }

    /**
     * 前端列表
     */
    @IgnoreAuth
    @RequestMapping("/list")
    public R list(@RequestParam Map<String, Object> params,YonghuEntity yonghu,
                  HttpServletRequest request){
        EntityWrapper<YonghuEntity> ew = new EntityWrapper<YonghuEntity>();

        PageUtils page = yonghuService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, yonghu), params), params));
        return R.ok().put("data", page);
    }

    /**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( YonghuEntity yonghu){
        EntityWrapper<YonghuEntity> ew = new EntityWrapper<YonghuEntity>();
        ew.allEq(MPUtil.allEQMapPre( yonghu, "yonghu"));
        return R.ok().put("data", yonghuService.selectListView(ew));
    }

    /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(YonghuEntity yonghu){
        EntityWrapper< YonghuEntity> ew = new EntityWrapper< YonghuEntity>();
        ew.allEq(MPUtil.allEQMapPre( yonghu, "yonghu"));
        YonghuView yonghuView =  yonghuService.selectView(ew);
        return R.ok("查询用户成功").put("data", yonghuView);
    }

    /**
     * 后端详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id){
        YonghuEntity yonghu = yonghuService.selectById(id);
        yonghu = yonghuService.selectView(new EntityWrapper<YonghuEntity>().eq("id", id));
        return R.ok().put("data", yonghu);
    }

    /**
     * 前端详情
     */
    @IgnoreAuth
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id){
        YonghuEntity yonghu = yonghuService.selectById(id);
        yonghu = yonghuService.selectView(new EntityWrapper<YonghuEntity>().eq("id", id));
        return R.ok().put("data", yonghu);
    }




    /**
     * 后端保存
     */
    @RequestMapping("/save")
    public R save(@RequestBody YonghuEntity yonghu, HttpServletRequest request){
        yonghu.setId(new Date().getTime()+new Double(Math.floor(Math.random()*1000)).longValue());
        //ValidatorUtils.validateEntity(yonghu);
        YonghuEntity u = yonghuService.selectOne(new EntityWrapper<YonghuEntity>().eq("zhanghao", yonghu.getZhanghao()));
        if(u!=null) {
            return R.error("用户已存在");
        }
        yonghu.setId(new Date().getTime());
        yonghuService.insert(yonghu);
        return R.ok();
    }

    /**
     * 前端保存
     */
    @RequestMapping("/add")
    public R add(@RequestBody YonghuEntity yonghu, HttpServletRequest request){
        yonghu.setId(new Date().getTime()+new Double(Math.floor(Math.random()*1000)).longValue());
        //ValidatorUtils.validateEntity(yonghu);
        YonghuEntity u = yonghuService.selectOne(new EntityWrapper<YonghuEntity>().eq("zhanghao", yonghu.getZhanghao()));
        if(u!=null) {
            return R.error("用户已存在");
        }
        yonghu.setId(new Date().getTime());
        yonghuService.insert(yonghu);
        return R.ok();
    }



    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    public R update(@RequestBody YonghuEntity yonghu, HttpServletRequest request){
        //ValidatorUtils.validateEntity(yonghu);
        yonghuService.updateById(yonghu);//全部更新
        return R.ok();
    }





    /**
     * 删除
     */
    @RequestMapping("/delete")
    public R delete(@RequestBody Long[] ids){
        yonghuService.deleteBatchIds(Arrays.asList(ids));
        return R.ok();
    }


    // ==================== 志愿者相关方法 ====================

    /**
     * 用户申请成为志愿者
     */
    @RequestMapping("/applyVolunteer")
    public R applyVolunteer(HttpServletRequest request){
        Long userId = (Long)request.getSession().getAttribute("userId");
        if(userId == null) {
            return R.error("请先登录");
        }

        YonghuEntity user = yonghuService.selectById(userId);
        if(user == null) {
            return R.error("用户不存在");
        }

        // 检查当前状态
        if("待审核".equals(user.getZhiyuanzheZhuangtai())) {
            return R.error("您的申请正在审核中，请耐心等待");
        }
        if("是".equals(user.getShifozhiyuanzhe())) {
            return R.error("您已经是志愿者了");
        }

        // 提交申请
        user.setZhiyuanzheZhuangtai("待审核");
        yonghuService.updateById(user);

        return R.ok("申请提交成功，请等待管理员审核");
    }

    /**
     * 管理员审核志愿者申请
     * @param id 用户ID
     * @param status 审核结果：approved(通过) 或 rejected(拒绝)
     */
    @RequestMapping("/reviewVolunteer")
    public R reviewVolunteer(@RequestParam Long id, @RequestParam String status, HttpServletRequest request){
        YonghuEntity user = yonghuService.selectById(id);
        if(user == null) {
            return R.error("用户不存在");
        }

        if(!"待审核".equals(user.getZhiyuanzheZhuangtai())) {
            return R.error("该用户未提交志愿者申请或已审核");
        }

        if("approved".equals(status)) {
            // 审核通过
            user.setZhiyuanzheZhuangtai("已通过");
            user.setShifozhiyuanzhe("是");
            yonghuService.updateById(user);
            return R.ok("审核通过，该用户已成为志愿者");
        } else if("rejected".equals(status)) {
            // 审核拒绝
            user.setZhiyuanzheZhuangtai("已拒绝");
            user.setShifozhiyuanzhe("否");
            yonghuService.updateById(user);
            return R.ok("已拒绝该用户的志愿者申请");
        } else {
            return R.error("审核状态参数错误");
        }
    }

    /**
     * 查询待审核的志愿者申请列表
     */
    @RequestMapping("/pendingVolunteers")
    public R pendingVolunteers(@RequestParam Map<String, Object> params){
        EntityWrapper<YonghuEntity> ew = new EntityWrapper<YonghuEntity>();
        ew.eq("zhiyuanzhe_zhuangtai", "待审核");

        PageUtils page = yonghuService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, new YonghuEntity()), params), params));
        return R.ok().put("data", page);
    }

    /**
     * 查询所有志愿者列表
     */
    @RequestMapping("/volunteerList")
    public R volunteerList(@RequestParam Map<String, Object> params){
        EntityWrapper<YonghuEntity> ew = new EntityWrapper<YonghuEntity>();
        ew.eq("shifozhiyuanzhe", "是");

        PageUtils page = yonghuService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, new YonghuEntity()), params), params));
        return R.ok().put("data", page);
    }

    /**
     * 取消志愿者身份（管理员操作）
     */
    @RequestMapping("/cancelVolunteer")
    public R cancelVolunteer(@RequestParam Long id){
        YonghuEntity user = yonghuService.selectById(id);
        if(user == null) {
            return R.error("用户不存在");
        }

        user.setShifozhiyuanzhe("否");
        user.setZhiyuanzheZhuangtai("未申请");
        yonghuService.updateById(user);

        return R.ok("已取消该用户的志愿者身份");
    }

    /**
     * 获取当前用户的志愿者状态
     */
    @RequestMapping("/volunteerStatus")
    public R volunteerStatus(HttpServletRequest request){
        Long userId = (Long)request.getSession().getAttribute("userId");
        if(userId == null) {
            return R.error("请先登录");
        }

        YonghuEntity user = yonghuService.selectById(userId);
        if(user == null) {
            return R.error("用户不存在");
        }

        Map<String, Object> result = new HashMap<>();
        result.put("zhiyuanzheZhuangtai", user.getZhiyuanzheZhuangtai());
        result.put("shifozhiyuanzhe", user.getShifozhiyuanzhe());

        return R.ok().put("data", result);
    }






}