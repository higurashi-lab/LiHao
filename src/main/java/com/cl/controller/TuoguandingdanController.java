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

import com.cl.entity.TuoguandingdanEntity;
import com.cl.entity.view.TuoguandingdanView;

import com.cl.service.TuoguandingdanService;
import com.cl.service.TuoguanxuqiuService;
import com.cl.entity.TuoguanxuqiuEntity;
import com.cl.service.TokenService;
import com.cl.utils.PageUtils;
import com.cl.utils.R;
import com.cl.utils.MPUtil;
import com.cl.utils.CommonUtil;
import java.io.IOException;

/**
 * 托管订单
 * 后端接口
 * @author
 * @email
 * @date 2025-12-26
 */
@RestController
@RequestMapping("/tuoguandingdan")
public class TuoguandingdanController {
    @Autowired
    private TuoguandingdanService tuoguandingdanService;

    @Autowired
    private TuoguanxuqiuService tuoguanxuqiuService;



    /**
     * 后端列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,TuoguandingdanEntity tuoguandingdan,
                  HttpServletRequest request){
        EntityWrapper<TuoguandingdanEntity> ew = new EntityWrapper<TuoguandingdanEntity>();

        // 获取当前登录用户ID
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        // 如果是用户角色，只能查看自己的托管订单
        if("yonghu".equals(tableName) && userId != null) {
            ew.eq("yonghu_id", userId);
        }

        PageUtils page = tuoguandingdanService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, tuoguandingdan), params), params));

        return R.ok().put("data", page);
    }

    /**
     * 前端列表
     */
    @RequestMapping("/list")
    public R list(@RequestParam Map<String, Object> params,TuoguandingdanEntity tuoguandingdan,
                  HttpServletRequest request){
        EntityWrapper<TuoguandingdanEntity> ew = new EntityWrapper<TuoguandingdanEntity>();

        // 获取当前登录用户ID
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        // 如果是用户角色，只能查看自己的托管订单
        if("yonghu".equals(tableName) && userId != null) {
            ew.eq("yonghu_id", userId);
        }

        PageUtils page = tuoguandingdanService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, tuoguandingdan), params), params));
        return R.ok().put("data", page);
    }

    /**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( TuoguandingdanEntity tuoguandingdan){
        EntityWrapper<TuoguandingdanEntity> ew = new EntityWrapper<TuoguandingdanEntity>();
        ew.allEq(MPUtil.allEQMapPre( tuoguandingdan, "tuoguandingdan"));
        return R.ok().put("data", tuoguandingdanService.selectListView(ew));
    }

    /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(TuoguandingdanEntity tuoguandingdan){
        EntityWrapper< TuoguandingdanEntity> ew = new EntityWrapper< TuoguandingdanEntity>();
        ew.allEq(MPUtil.allEQMapPre( tuoguandingdan, "tuoguandingdan"));
        TuoguandingdanView tuoguandingdanView =  tuoguandingdanService.selectView(ew);
        return R.ok("查询托管订单成功").put("data", tuoguandingdanView);
    }

    /**
     * 后端详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id, HttpServletRequest request){
        TuoguandingdanEntity tuoguandingdan = tuoguandingdanService.selectById(id);

        // 权限验证：普通用户只能查看自己的数据
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            if(tuoguandingdan != null && !userId.equals(tuoguandingdan.getYonghuId())) {
                return R.error("无权查看他人的托管订单");
            }
        }

        tuoguandingdan = tuoguandingdanService.selectView(new EntityWrapper<TuoguandingdanEntity>().eq("id", id));
        return R.ok().put("data", tuoguandingdan);
    }

    /**
     * 前端详情
     */
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id, HttpServletRequest request){
        TuoguandingdanEntity tuoguandingdan = tuoguandingdanService.selectById(id);

        // 权限验证：普通用户只能查看自己的数据
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            if(tuoguandingdan != null && !userId.equals(tuoguandingdan.getYonghuId())) {
                return R.error("无权查看他人的托管订单");
            }
        }

        tuoguandingdan = tuoguandingdanService.selectView(new EntityWrapper<TuoguandingdanEntity>().eq("id", id));
        return R.ok().put("data", tuoguandingdan);
    }




    /**
     * 后端保存（接单）
     */
    @RequestMapping("/save")
    public R save(@RequestBody TuoguandingdanEntity tuoguandingdan, HttpServletRequest request){
        tuoguandingdan.setId(new Date().getTime()+new Double(Math.floor(Math.random()*1000)).longValue());

        // 生成订单编号
        SimpleDateFormat sdf = new SimpleDateFormat("yyyyMMddHHmmss");
        String dingdanbianhao = "DD" + sdf.format(new Date()) + (int)(Math.random()*1000);
        tuoguandingdan.setDingdanbianhao(dingdanbianhao);

        // 设置接单时间
        tuoguandingdan.setJiedanshijian(new Date());

        // 更新需求状态为已接单
        if(tuoguandingdan.getXuqiuId() != null) {
            TuoguanxuqiuEntity xuqiu = tuoguanxuqiuService.selectById(tuoguandingdan.getXuqiuId());
            if(xuqiu != null) {
                xuqiu.setXuqiuzhuangtai("已接单");
                tuoguanxuqiuService.updateById(xuqiu);
            }
        }

        tuoguandingdanService.insert(tuoguandingdan);
        return R.ok();
    }

    /**
     * 前端保存
     */
    @RequestMapping("/add")
    public R add(@RequestBody TuoguandingdanEntity tuoguandingdan, HttpServletRequest request){
        tuoguandingdan.setId(new Date().getTime()+new Double(Math.floor(Math.random()*1000)).longValue());

        // 生成订单编号
        SimpleDateFormat sdf = new SimpleDateFormat("yyyyMMddHHmmss");
        String dingdanbianhao = "DD" + sdf.format(new Date()) + (int)(Math.random()*1000);
        tuoguandingdan.setDingdanbianhao(dingdanbianhao);

        // 设置接单时间
        tuoguandingdan.setJiedanshijian(new Date());

        // 更新需求状态为已接单
        if(tuoguandingdan.getXuqiuId() != null) {
            TuoguanxuqiuEntity xuqiu = tuoguanxuqiuService.selectById(tuoguandingdan.getXuqiuId());
            if(xuqiu != null) {
                xuqiu.setXuqiuzhuangtai("已接单");
                tuoguanxuqiuService.updateById(xuqiu);
            }
        }

        tuoguandingdanService.insert(tuoguandingdan);
        return R.ok();
    }



    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    public R update(@RequestBody TuoguandingdanEntity tuoguandingdan, HttpServletRequest request){
        // 权限验证：普通用户只能修改自己的数据
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            TuoguandingdanEntity entity = tuoguandingdanService.selectById(tuoguandingdan.getId());
            if(entity != null && !userId.equals(entity.getYonghuId())) {
                return R.error("无权修改他人的托管订单");
            }
        }

        // 如果订单状态变为已完成，设置完成时间
        if("已完成".equals(tuoguandingdan.getDingdanzhuangtai())) {
            tuoguandingdan.setWanchengshijian(new Date());
        }

        // 如果支付状态变为已支付，设置支付时间
        if("已支付".equals(tuoguandingdan.getZhifuzhuangtai()) && tuoguandingdan.getZhifushijian() == null) {
            tuoguandingdan.setZhifushijian(new Date());
        }

        tuoguandingdanService.updateById(tuoguandingdan);
        return R.ok();
    }





    /**
     * 删除
     */
    @RequestMapping("/delete")
    public R delete(@RequestBody Long[] ids, HttpServletRequest request){
        // 权限验证：普通用户只能删除自己的数据
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            for(Long id : ids) {
                TuoguandingdanEntity entity = tuoguandingdanService.selectById(id);
                if(entity != null && !userId.equals(entity.getYonghuId())) {
                    return R.error("无权删除他人的托管订单");
                }
            }
        }

        tuoguandingdanService.deleteBatchIds(Arrays.asList(ids));
        return R.ok();
    }










}
